var _E=Object.defineProperty;var vE=(o,e,t)=>e in o?_E(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var Xe=(o,e,t)=>vE(o,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();var fp={exports:{}},lu={},dp={exports:{}},Ut={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lv;function xE(){if(Lv)return Ut;Lv=1;var o=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),n=Symbol.for("react.strict_mode"),r=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),l=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),g=Symbol.iterator;function _(z){return z===null||typeof z!="object"?null:(z=g&&z[g]||z["@@iterator"],typeof z=="function"?z:null)}var m={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,S={};function y(z,oe,Ue){this.props=z,this.context=oe,this.refs=S,this.updater=Ue||m}y.prototype.isReactComponent={},y.prototype.setState=function(z,oe){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,oe,"setState")},y.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function x(){}x.prototype=y.prototype;function P(z,oe,Ue){this.props=z,this.context=oe,this.refs=S,this.updater=Ue||m}var R=P.prototype=new x;R.constructor=P,E(R,y.prototype),R.isPureReactComponent=!0;var T=Array.isArray,F=Object.prototype.hasOwnProperty,U={current:null},N={key:!0,ref:!0,__self:!0,__source:!0};function k(z,oe,Ue){var Q,me={},he=null,ge=null;if(oe!=null)for(Q in oe.ref!==void 0&&(ge=oe.ref),oe.key!==void 0&&(he=""+oe.key),oe)F.call(oe,Q)&&!N.hasOwnProperty(Q)&&(me[Q]=oe[Q]);var Se=arguments.length-2;if(Se===1)me.children=Ue;else if(1<Se){for(var we=Array(Se),Ye=0;Ye<Se;Ye++)we[Ye]=arguments[Ye+2];me.children=we}if(z&&z.defaultProps)for(Q in Se=z.defaultProps,Se)me[Q]===void 0&&(me[Q]=Se[Q]);return{$$typeof:o,type:z,key:he,ref:ge,props:me,_owner:U.current}}function b(z,oe){return{$$typeof:o,type:z.type,key:oe,ref:z.ref,props:z.props,_owner:z._owner}}function A(z){return typeof z=="object"&&z!==null&&z.$$typeof===o}function H(z){var oe={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(Ue){return oe[Ue]})}var X=/\/+/g;function K(z,oe){return typeof z=="object"&&z!==null&&z.key!=null?H(""+z.key):oe.toString(36)}function se(z,oe,Ue,Q,me){var he=typeof z;(he==="undefined"||he==="boolean")&&(z=null);var ge=!1;if(z===null)ge=!0;else switch(he){case"string":case"number":ge=!0;break;case"object":switch(z.$$typeof){case o:case e:ge=!0}}if(ge)return ge=z,me=me(ge),z=Q===""?"."+K(ge,0):Q,T(me)?(Ue="",z!=null&&(Ue=z.replace(X,"$&/")+"/"),se(me,oe,Ue,"",function(Ye){return Ye})):me!=null&&(A(me)&&(me=b(me,Ue+(!me.key||ge&&ge.key===me.key?"":(""+me.key).replace(X,"$&/")+"/")+z)),oe.push(me)),1;if(ge=0,Q=Q===""?".":Q+":",T(z))for(var Se=0;Se<z.length;Se++){he=z[Se];var we=Q+K(he,Se);ge+=se(he,oe,Ue,we,me)}else if(we=_(z),typeof we=="function")for(z=we.call(z),Se=0;!(he=z.next()).done;)he=he.value,we=Q+K(he,Se++),ge+=se(he,oe,Ue,we,me);else if(he==="object")throw oe=String(z),Error("Objects are not valid as a React child (found: "+(oe==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":oe)+"). If you meant to render a collection of children, use an array instead.");return ge}function ce(z,oe,Ue){if(z==null)return z;var Q=[],me=0;return se(z,Q,"","",function(he){return oe.call(Ue,he,me++)}),Q}function ee(z){if(z._status===-1){var oe=z._result;oe=oe(),oe.then(function(Ue){(z._status===0||z._status===-1)&&(z._status=1,z._result=Ue)},function(Ue){(z._status===0||z._status===-1)&&(z._status=2,z._result=Ue)}),z._status===-1&&(z._status=0,z._result=oe)}if(z._status===1)return z._result.default;throw z._result}var J={current:null},V={transition:null},le={ReactCurrentDispatcher:J,ReactCurrentBatchConfig:V,ReactCurrentOwner:U};function I(){throw Error("act(...) is not supported in production builds of React.")}return Ut.Children={map:ce,forEach:function(z,oe,Ue){ce(z,function(){oe.apply(this,arguments)},Ue)},count:function(z){var oe=0;return ce(z,function(){oe++}),oe},toArray:function(z){return ce(z,function(oe){return oe})||[]},only:function(z){if(!A(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},Ut.Component=y,Ut.Fragment=t,Ut.Profiler=r,Ut.PureComponent=P,Ut.StrictMode=n,Ut.Suspense=f,Ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=le,Ut.act=I,Ut.cloneElement=function(z,oe,Ue){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var Q=E({},z.props),me=z.key,he=z.ref,ge=z._owner;if(oe!=null){if(oe.ref!==void 0&&(he=oe.ref,ge=U.current),oe.key!==void 0&&(me=""+oe.key),z.type&&z.type.defaultProps)var Se=z.type.defaultProps;for(we in oe)F.call(oe,we)&&!N.hasOwnProperty(we)&&(Q[we]=oe[we]===void 0&&Se!==void 0?Se[we]:oe[we])}var we=arguments.length-2;if(we===1)Q.children=Ue;else if(1<we){Se=Array(we);for(var Ye=0;Ye<we;Ye++)Se[Ye]=arguments[Ye+2];Q.children=Se}return{$$typeof:o,type:z.type,key:me,ref:he,props:Q,_owner:ge}},Ut.createContext=function(z){return z={$$typeof:l,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:a,_context:z},z.Consumer=z},Ut.createElement=k,Ut.createFactory=function(z){var oe=k.bind(null,z);return oe.type=z,oe},Ut.createRef=function(){return{current:null}},Ut.forwardRef=function(z){return{$$typeof:c,render:z}},Ut.isValidElement=A,Ut.lazy=function(z){return{$$typeof:p,_payload:{_status:-1,_result:z},_init:ee}},Ut.memo=function(z,oe){return{$$typeof:h,type:z,compare:oe===void 0?null:oe}},Ut.startTransition=function(z){var oe=V.transition;V.transition={};try{z()}finally{V.transition=oe}},Ut.unstable_act=I,Ut.useCallback=function(z,oe){return J.current.useCallback(z,oe)},Ut.useContext=function(z){return J.current.useContext(z)},Ut.useDebugValue=function(){},Ut.useDeferredValue=function(z){return J.current.useDeferredValue(z)},Ut.useEffect=function(z,oe){return J.current.useEffect(z,oe)},Ut.useId=function(){return J.current.useId()},Ut.useImperativeHandle=function(z,oe,Ue){return J.current.useImperativeHandle(z,oe,Ue)},Ut.useInsertionEffect=function(z,oe){return J.current.useInsertionEffect(z,oe)},Ut.useLayoutEffect=function(z,oe){return J.current.useLayoutEffect(z,oe)},Ut.useMemo=function(z,oe){return J.current.useMemo(z,oe)},Ut.useReducer=function(z,oe,Ue){return J.current.useReducer(z,oe,Ue)},Ut.useRef=function(z){return J.current.useRef(z)},Ut.useState=function(z){return J.current.useState(z)},Ut.useSyncExternalStore=function(z,oe,Ue){return J.current.useSyncExternalStore(z,oe,Ue)},Ut.useTransition=function(){return J.current.useTransition()},Ut.version="18.3.1",Ut}var Dv;function Rg(){return Dv||(Dv=1,dp.exports=xE()),dp.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iv;function yE(){if(Iv)return lu;Iv=1;var o=Rg(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),n=Object.prototype.hasOwnProperty,r=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function l(c,f,h){var p,g={},_=null,m=null;h!==void 0&&(_=""+h),f.key!==void 0&&(_=""+f.key),f.ref!==void 0&&(m=f.ref);for(p in f)n.call(f,p)&&!a.hasOwnProperty(p)&&(g[p]=f[p]);if(c&&c.defaultProps)for(p in f=c.defaultProps,f)g[p]===void 0&&(g[p]=f[p]);return{$$typeof:e,type:c,key:_,ref:m,props:g,_owner:r.current}}return lu.Fragment=t,lu.jsx=l,lu.jsxs=l,lu}var Uv;function SE(){return Uv||(Uv=1,fp.exports=yE()),fp.exports}var w=SE(),kt=Rg(),af={},hp={exports:{}},bi={},pp={exports:{}},mp={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fv;function ME(){return Fv||(Fv=1,(function(o){function e(V,le){var I=V.length;V.push(le);e:for(;0<I;){var z=I-1>>>1,oe=V[z];if(0<r(oe,le))V[z]=le,V[I]=oe,I=z;else break e}}function t(V){return V.length===0?null:V[0]}function n(V){if(V.length===0)return null;var le=V[0],I=V.pop();if(I!==le){V[0]=I;e:for(var z=0,oe=V.length,Ue=oe>>>1;z<Ue;){var Q=2*(z+1)-1,me=V[Q],he=Q+1,ge=V[he];if(0>r(me,I))he<oe&&0>r(ge,me)?(V[z]=ge,V[he]=I,z=he):(V[z]=me,V[Q]=I,z=Q);else if(he<oe&&0>r(ge,I))V[z]=ge,V[he]=I,z=he;else break e}}return le}function r(V,le){var I=V.sortIndex-le.sortIndex;return I!==0?I:V.id-le.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;o.unstable_now=function(){return a.now()}}else{var l=Date,c=l.now();o.unstable_now=function(){return l.now()-c}}var f=[],h=[],p=1,g=null,_=3,m=!1,E=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,x=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function R(V){for(var le=t(h);le!==null;){if(le.callback===null)n(h);else if(le.startTime<=V)n(h),le.sortIndex=le.expirationTime,e(f,le);else break;le=t(h)}}function T(V){if(S=!1,R(V),!E)if(t(f)!==null)E=!0,ee(F);else{var le=t(h);le!==null&&J(T,le.startTime-V)}}function F(V,le){E=!1,S&&(S=!1,x(k),k=-1),m=!0;var I=_;try{for(R(le),g=t(f);g!==null&&(!(g.expirationTime>le)||V&&!H());){var z=g.callback;if(typeof z=="function"){g.callback=null,_=g.priorityLevel;var oe=z(g.expirationTime<=le);le=o.unstable_now(),typeof oe=="function"?g.callback=oe:g===t(f)&&n(f),R(le)}else n(f);g=t(f)}if(g!==null)var Ue=!0;else{var Q=t(h);Q!==null&&J(T,Q.startTime-le),Ue=!1}return Ue}finally{g=null,_=I,m=!1}}var U=!1,N=null,k=-1,b=5,A=-1;function H(){return!(o.unstable_now()-A<b)}function X(){if(N!==null){var V=o.unstable_now();A=V;var le=!0;try{le=N(!0,V)}finally{le?K():(U=!1,N=null)}}else U=!1}var K;if(typeof P=="function")K=function(){P(X)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,ce=se.port2;se.port1.onmessage=X,K=function(){ce.postMessage(null)}}else K=function(){y(X,0)};function ee(V){N=V,U||(U=!0,K())}function J(V,le){k=y(function(){V(o.unstable_now())},le)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(V){V.callback=null},o.unstable_continueExecution=function(){E||m||(E=!0,ee(F))},o.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<V?Math.floor(1e3/V):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_getFirstCallbackNode=function(){return t(f)},o.unstable_next=function(V){switch(_){case 1:case 2:case 3:var le=3;break;default:le=_}var I=_;_=le;try{return V()}finally{_=I}},o.unstable_pauseExecution=function(){},o.unstable_requestPaint=function(){},o.unstable_runWithPriority=function(V,le){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var I=_;_=V;try{return le()}finally{_=I}},o.unstable_scheduleCallback=function(V,le,I){var z=o.unstable_now();switch(typeof I=="object"&&I!==null?(I=I.delay,I=typeof I=="number"&&0<I?z+I:z):I=z,V){case 1:var oe=-1;break;case 2:oe=250;break;case 5:oe=1073741823;break;case 4:oe=1e4;break;default:oe=5e3}return oe=I+oe,V={id:p++,callback:le,priorityLevel:V,startTime:I,expirationTime:oe,sortIndex:-1},I>z?(V.sortIndex=I,e(h,V),t(f)===null&&V===t(h)&&(S?(x(k),k=-1):S=!0,J(T,I-z))):(V.sortIndex=oe,e(f,V),E||m||(E=!0,ee(F))),V},o.unstable_shouldYield=H,o.unstable_wrapCallback=function(V){var le=_;return function(){var I=_;_=le;try{return V.apply(this,arguments)}finally{_=I}}}})(mp)),mp}var Ov;function EE(){return Ov||(Ov=1,pp.exports=ME()),pp.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kv;function wE(){if(kv)return bi;kv=1;var o=Rg(),e=EE();function t(i){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+i,u=1;u<arguments.length;u++)s+="&args[]="+encodeURIComponent(arguments[u]);return"Minified React error #"+i+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var n=new Set,r={};function a(i,s){l(i,s),l(i+"Capture",s)}function l(i,s){for(r[i]=s,i=0;i<s.length;i++)n.add(s[i])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},g={};function _(i){return f.call(g,i)?!0:f.call(p,i)?!1:h.test(i)?g[i]=!0:(p[i]=!0,!1)}function m(i,s,u,d){if(u!==null&&u.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return d?!1:u!==null?!u.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function E(i,s,u,d){if(s===null||typeof s>"u"||m(i,s,u,d))return!0;if(d)return!1;if(u!==null)switch(u.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function S(i,s,u,d,v,M,C){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=d,this.attributeNamespace=v,this.mustUseProperty=u,this.propertyName=i,this.type=s,this.sanitizeURL=M,this.removeEmptyString=C}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){y[i]=new S(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var s=i[0];y[s]=new S(s,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){y[i]=new S(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){y[i]=new S(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){y[i]=new S(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){y[i]=new S(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){y[i]=new S(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){y[i]=new S(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){y[i]=new S(i,5,!1,i.toLowerCase(),null,!1,!1)});var x=/[\-:]([a-z])/g;function P(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var s=i.replace(x,P);y[s]=new S(s,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var s=i.replace(x,P);y[s]=new S(s,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var s=i.replace(x,P);y[s]=new S(s,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){y[i]=new S(i,1,!1,i.toLowerCase(),null,!1,!1)}),y.xlinkHref=new S("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){y[i]=new S(i,1,!1,i.toLowerCase(),null,!0,!0)});function R(i,s,u,d){var v=y.hasOwnProperty(s)?y[s]:null;(v!==null?v.type!==0:d||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(E(s,u,v,d)&&(u=null),d||v===null?_(s)&&(u===null?i.removeAttribute(s):i.setAttribute(s,""+u)):v.mustUseProperty?i[v.propertyName]=u===null?v.type===3?!1:"":u:(s=v.attributeName,d=v.attributeNamespace,u===null?i.removeAttribute(s):(v=v.type,u=v===3||v===4&&u===!0?"":""+u,d?i.setAttributeNS(d,s,u):i.setAttribute(s,u))))}var T=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,F=Symbol.for("react.element"),U=Symbol.for("react.portal"),N=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),H=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),ce=Symbol.for("react.memo"),ee=Symbol.for("react.lazy"),J=Symbol.for("react.offscreen"),V=Symbol.iterator;function le(i){return i===null||typeof i!="object"?null:(i=V&&i[V]||i["@@iterator"],typeof i=="function"?i:null)}var I=Object.assign,z;function oe(i){if(z===void 0)try{throw Error()}catch(u){var s=u.stack.trim().match(/\n( *(at )?)/);z=s&&s[1]||""}return`
`+z+i}var Ue=!1;function Q(i,s){if(!i||Ue)return"";Ue=!0;var u=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(fe){var d=fe}Reflect.construct(i,[],s)}else{try{s.call()}catch(fe){d=fe}i.call(s.prototype)}else{try{throw Error()}catch(fe){d=fe}i()}}catch(fe){if(fe&&d&&typeof fe.stack=="string"){for(var v=fe.stack.split(`
`),M=d.stack.split(`
`),C=v.length-1,B=M.length-1;1<=C&&0<=B&&v[C]!==M[B];)B--;for(;1<=C&&0<=B;C--,B--)if(v[C]!==M[B]){if(C!==1||B!==1)do if(C--,B--,0>B||v[C]!==M[B]){var W=`
`+v[C].replace(" at new "," at ");return i.displayName&&W.includes("<anonymous>")&&(W=W.replace("<anonymous>",i.displayName)),W}while(1<=C&&0<=B);break}}}finally{Ue=!1,Error.prepareStackTrace=u}return(i=i?i.displayName||i.name:"")?oe(i):""}function me(i){switch(i.tag){case 5:return oe(i.type);case 16:return oe("Lazy");case 13:return oe("Suspense");case 19:return oe("SuspenseList");case 0:case 2:case 15:return i=Q(i.type,!1),i;case 11:return i=Q(i.type.render,!1),i;case 1:return i=Q(i.type,!0),i;default:return""}}function he(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case N:return"Fragment";case U:return"Portal";case b:return"Profiler";case k:return"StrictMode";case K:return"Suspense";case se:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case H:return(i.displayName||"Context")+".Consumer";case A:return(i._context.displayName||"Context")+".Provider";case X:var s=i.render;return i=i.displayName,i||(i=s.displayName||s.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case ce:return s=i.displayName||null,s!==null?s:he(i.type)||"Memo";case ee:s=i._payload,i=i._init;try{return he(i(s))}catch{}}return null}function ge(i){var s=i.type;switch(i.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=s.render,i=i.displayName||i.name||"",s.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return he(s);case 8:return s===k?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function Se(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function we(i){var s=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function Ye(i){var s=we(i)?"checked":"value",u=Object.getOwnPropertyDescriptor(i.constructor.prototype,s),d=""+i[s];if(!i.hasOwnProperty(s)&&typeof u<"u"&&typeof u.get=="function"&&typeof u.set=="function"){var v=u.get,M=u.set;return Object.defineProperty(i,s,{configurable:!0,get:function(){return v.call(this)},set:function(C){d=""+C,M.call(this,C)}}),Object.defineProperty(i,s,{enumerable:u.enumerable}),{getValue:function(){return d},setValue:function(C){d=""+C},stopTracking:function(){i._valueTracker=null,delete i[s]}}}}function _t(i){i._valueTracker||(i._valueTracker=Ye(i))}function rt(i){if(!i)return!1;var s=i._valueTracker;if(!s)return!0;var u=s.getValue(),d="";return i&&(d=we(i)?i.checked?"true":"false":i.value),i=d,i!==u?(s.setValue(i),!0):!1}function Le(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function j(i,s){var u=s.checked;return I({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:u??i._wrapperState.initialChecked})}function Dt(i,s){var u=s.defaultValue==null?"":s.defaultValue,d=s.checked!=null?s.checked:s.defaultChecked;u=Se(s.value!=null?s.value:u),i._wrapperState={initialChecked:d,initialValue:u,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function Qe(i,s){s=s.checked,s!=null&&R(i,"checked",s,!1)}function Z(i,s){Qe(i,s);var u=Se(s.value),d=s.type;if(u!=null)d==="number"?(u===0&&i.value===""||i.value!=u)&&(i.value=""+u):i.value!==""+u&&(i.value=""+u);else if(d==="submit"||d==="reset"){i.removeAttribute("value");return}s.hasOwnProperty("value")?Et(i,s.type,u):s.hasOwnProperty("defaultValue")&&Et(i,s.type,Se(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(i.defaultChecked=!!s.defaultChecked)}function je(i,s,u){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var d=s.type;if(!(d!=="submit"&&d!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+i._wrapperState.initialValue,u||s===i.value||(i.value=s),i.defaultValue=s}u=i.name,u!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,u!==""&&(i.name=u)}function Et(i,s,u){(s!=="number"||Le(i.ownerDocument)!==i)&&(u==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+u&&(i.defaultValue=""+u))}var qe=Array.isArray;function O(i,s,u,d){if(i=i.options,s){s={};for(var v=0;v<u.length;v++)s["$"+u[v]]=!0;for(u=0;u<i.length;u++)v=s.hasOwnProperty("$"+i[u].value),i[u].selected!==v&&(i[u].selected=v),v&&d&&(i[u].defaultSelected=!0)}else{for(u=""+Se(u),s=null,v=0;v<i.length;v++){if(i[v].value===u){i[v].selected=!0,d&&(i[v].defaultSelected=!0);return}s!==null||i[v].disabled||(s=i[v])}s!==null&&(s.selected=!0)}}function L(i,s){if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));return I({},s,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function ne(i,s){var u=s.value;if(u==null){if(u=s.children,s=s.defaultValue,u!=null){if(s!=null)throw Error(t(92));if(qe(u)){if(1<u.length)throw Error(t(93));u=u[0]}s=u}s==null&&(s=""),u=s}i._wrapperState={initialValue:Se(u)}}function xe(i,s){var u=Se(s.value),d=Se(s.defaultValue);u!=null&&(u=""+u,u!==i.value&&(i.value=u),s.defaultValue==null&&i.defaultValue!==u&&(i.defaultValue=u)),d!=null&&(i.defaultValue=""+d)}function _e(i){var s=i.textContent;s===i._wrapperState.initialValue&&s!==""&&s!==null&&(i.value=s)}function pe(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ce(i,s){return i==null||i==="http://www.w3.org/1999/xhtml"?pe(s):i==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var be,Fe=(function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,u,d,v){MSApp.execUnsafeLocalFunction(function(){return i(s,u,d,v)})}:i})(function(i,s){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=s;else{for(be=be||document.createElement("div"),be.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=be.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;s.firstChild;)i.appendChild(s.firstChild)}});function ut(i,s){if(s){var u=i.firstChild;if(u&&u===i.lastChild&&u.nodeType===3){u.nodeValue=s;return}}i.textContent=s}var Ee={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Pe=["Webkit","ms","Moz","O"];Object.keys(Ee).forEach(function(i){Pe.forEach(function(s){s=s+i.charAt(0).toUpperCase()+i.substring(1),Ee[s]=Ee[i]})});function st(i,s,u){return s==null||typeof s=="boolean"||s===""?"":u||typeof s!="number"||s===0||Ee.hasOwnProperty(i)&&Ee[i]?(""+s).trim():s+"px"}function tt(i,s){i=i.style;for(var u in s)if(s.hasOwnProperty(u)){var d=u.indexOf("--")===0,v=st(u,s[u],d);u==="float"&&(u="cssFloat"),d?i.setProperty(u,v):i[u]=v}}var ke=I({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ft(i,s){if(s){if(ke[i]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,i));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(t(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}}function lt(i,s){if(i.indexOf("-")===-1)return typeof s.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var At=null;function G(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var De=null,de=null,ve=null;function Ie(i){if(i=Yl(i)){if(typeof De!="function")throw Error(t(280));var s=i.stateNode;s&&(s=Sc(s),De(i.stateNode,i.type,s))}}function Oe(i){de?ve?ve.push(i):ve=[i]:de=i}function mt(){if(de){var i=de,s=ve;if(ve=de=null,Ie(i),s)for(i=0;i<s.length;i++)Ie(s[i])}}function Ot(i,s){return i(s)}function on(){}var He=!1;function Je(i,s,u){if(He)return i(s,u);He=!0;try{return Ot(i,s,u)}finally{He=!1,(de!==null||ve!==null)&&(on(),mt())}}function xt(i,s){var u=i.stateNode;if(u===null)return null;var d=Sc(u);if(d===null)return null;u=d[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(d=!d.disabled)||(i=i.type,d=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!d;break e;default:i=!1}if(i)return null;if(u&&typeof u!="function")throw Error(t(231,s,typeof u));return u}var ze=!1;if(c)try{var dt={};Object.defineProperty(dt,"passive",{get:function(){ze=!0}}),window.addEventListener("test",dt,dt),window.removeEventListener("test",dt,dt)}catch{ze=!1}function nt(i,s,u,d,v,M,C,B,W){var fe=Array.prototype.slice.call(arguments,3);try{s.apply(u,fe)}catch(Te){this.onError(Te)}}var ct=!1,rn=null,wt=!1,jt=null,yn={onError:function(i){ct=!0,rn=i}};function Yt(i,s,u,d,v,M,C,B,W){ct=!1,rn=null,nt.apply(yn,arguments)}function qt(i,s,u,d,v,M,C,B,W){if(Yt.apply(this,arguments),ct){if(ct){var fe=rn;ct=!1,rn=null}else throw Error(t(198));wt||(wt=!0,jt=fe)}}function It(i){var s=i,u=i;if(i.alternate)for(;s.return;)s=s.return;else{i=s;do s=i,(s.flags&4098)!==0&&(u=s.return),i=s.return;while(i)}return s.tag===3?u:null}function Zn(i){if(i.tag===13){var s=i.memoizedState;if(s===null&&(i=i.alternate,i!==null&&(s=i.memoizedState)),s!==null)return s.dehydrated}return null}function Qt(i){if(It(i)!==i)throw Error(t(188))}function Xn(i){var s=i.alternate;if(!s){if(s=It(i),s===null)throw Error(t(188));return s!==i?null:i}for(var u=i,d=s;;){var v=u.return;if(v===null)break;var M=v.alternate;if(M===null){if(d=v.return,d!==null){u=d;continue}break}if(v.child===M.child){for(M=v.child;M;){if(M===u)return Qt(v),i;if(M===d)return Qt(v),s;M=M.sibling}throw Error(t(188))}if(u.return!==d.return)u=v,d=M;else{for(var C=!1,B=v.child;B;){if(B===u){C=!0,u=v,d=M;break}if(B===d){C=!0,d=v,u=M;break}B=B.sibling}if(!C){for(B=M.child;B;){if(B===u){C=!0,u=M,d=v;break}if(B===d){C=!0,d=M,u=v;break}B=B.sibling}if(!C)throw Error(t(189))}}if(u.alternate!==d)throw Error(t(190))}if(u.tag!==3)throw Error(t(188));return u.stateNode.current===u?i:s}function D(i){return i=Xn(i),i!==null?Y(i):null}function Y(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var s=Y(i);if(s!==null)return s;i=i.sibling}return null}var ie=e.unstable_scheduleCallback,re=e.unstable_cancelCallback,$=e.unstable_shouldYield,Re=e.unstable_requestPaint,ye=e.unstable_now,Be=e.unstable_getCurrentPriorityLevel,Ge=e.unstable_ImmediatePriority,gt=e.unstable_UserBlockingPriority,vt=e.unstable_NormalPriority,$e=e.unstable_LowPriority,St=e.unstable_IdlePriority,Ft=null,Ct=null;function an(i){if(Ct&&typeof Ct.onCommitFiberRoot=="function")try{Ct.onCommitFiberRoot(Ft,i,void 0,(i.current.flags&128)===128)}catch{}}var Tt=Math.clz32?Math.clz32:Vt,at=Math.log,wr=Math.LN2;function Vt(i){return i>>>=0,i===0?32:31-(at(i)/wr|0)|0}var Qn=64,Tr=4194304;function Pn(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function zr(i,s){var u=i.pendingLanes;if(u===0)return 0;var d=0,v=i.suspendedLanes,M=i.pingedLanes,C=u&268435455;if(C!==0){var B=C&~v;B!==0?d=Pn(B):(M&=C,M!==0&&(d=Pn(M)))}else C=u&~v,C!==0?d=Pn(C):M!==0&&(d=Pn(M));if(d===0)return 0;if(s!==0&&s!==d&&(s&v)===0&&(v=d&-d,M=s&-s,v>=M||v===16&&(M&4194240)!==0))return s;if((d&4)!==0&&(d|=u&16),s=i.entangledLanes,s!==0)for(i=i.entanglements,s&=d;0<s;)u=31-Tt(s),v=1<<u,d|=i[u],s&=~v;return d}function tn(i,s){switch(i){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ir(i,s){for(var u=i.suspendedLanes,d=i.pingedLanes,v=i.expirationTimes,M=i.pendingLanes;0<M;){var C=31-Tt(M),B=1<<C,W=v[C];W===-1?((B&u)===0||(B&d)!==0)&&(v[C]=tn(B,s)):W<=s&&(i.expiredLanes|=B),M&=~B}}function ts(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function fi(){var i=Qn;return Qn<<=1,(Qn&4194240)===0&&(Qn=64),i}function rr(i){for(var s=[],u=0;31>u;u++)s.push(i);return s}function Ei(i,s,u){i.pendingLanes|=s,s!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,s=31-Tt(s),i[s]=u}function sc(i,s){var u=i.pendingLanes&~s;i.pendingLanes=s,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=s,i.mutableReadLanes&=s,i.entangledLanes&=s,s=i.entanglements;var d=i.eventTimes;for(i=i.expirationTimes;0<u;){var v=31-Tt(u),M=1<<v;s[v]=0,d[v]=-1,i[v]=-1,u&=~M}}function Id(i,s){var u=i.entangledLanes|=s;for(i=i.entanglements;u;){var d=31-Tt(u),v=1<<d;v&s|i[d]&s&&(i[d]|=s),u&=~v}}var $t=0;function c_(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var f_,Ud,d_,h_,p_,Fd=!1,oc=[],Rs=null,bs=null,Ps=null,Nl=new Map,Ll=new Map,Ns=[],zM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function m_(i,s){switch(i){case"focusin":case"focusout":Rs=null;break;case"dragenter":case"dragleave":bs=null;break;case"mouseover":case"mouseout":Ps=null;break;case"pointerover":case"pointerout":Nl.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ll.delete(s.pointerId)}}function Dl(i,s,u,d,v,M){return i===null||i.nativeEvent!==M?(i={blockedOn:s,domEventName:u,eventSystemFlags:d,nativeEvent:M,targetContainers:[v]},s!==null&&(s=Yl(s),s!==null&&Ud(s)),i):(i.eventSystemFlags|=d,s=i.targetContainers,v!==null&&s.indexOf(v)===-1&&s.push(v),i)}function BM(i,s,u,d,v){switch(s){case"focusin":return Rs=Dl(Rs,i,s,u,d,v),!0;case"dragenter":return bs=Dl(bs,i,s,u,d,v),!0;case"mouseover":return Ps=Dl(Ps,i,s,u,d,v),!0;case"pointerover":var M=v.pointerId;return Nl.set(M,Dl(Nl.get(M)||null,i,s,u,d,v)),!0;case"gotpointercapture":return M=v.pointerId,Ll.set(M,Dl(Ll.get(M)||null,i,s,u,d,v)),!0}return!1}function g_(i){var s=Mo(i.target);if(s!==null){var u=It(s);if(u!==null){if(s=u.tag,s===13){if(s=Zn(u),s!==null){i.blockedOn=s,p_(i.priority,function(){d_(u)});return}}else if(s===3&&u.stateNode.current.memoizedState.isDehydrated){i.blockedOn=u.tag===3?u.stateNode.containerInfo:null;return}}}i.blockedOn=null}function ac(i){if(i.blockedOn!==null)return!1;for(var s=i.targetContainers;0<s.length;){var u=kd(i.domEventName,i.eventSystemFlags,s[0],i.nativeEvent);if(u===null){u=i.nativeEvent;var d=new u.constructor(u.type,u);At=d,u.target.dispatchEvent(d),At=null}else return s=Yl(u),s!==null&&Ud(s),i.blockedOn=u,!1;s.shift()}return!0}function __(i,s,u){ac(i)&&u.delete(s)}function HM(){Fd=!1,Rs!==null&&ac(Rs)&&(Rs=null),bs!==null&&ac(bs)&&(bs=null),Ps!==null&&ac(Ps)&&(Ps=null),Nl.forEach(__),Ll.forEach(__)}function Il(i,s){i.blockedOn===s&&(i.blockedOn=null,Fd||(Fd=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,HM)))}function Ul(i){function s(v){return Il(v,i)}if(0<oc.length){Il(oc[0],i);for(var u=1;u<oc.length;u++){var d=oc[u];d.blockedOn===i&&(d.blockedOn=null)}}for(Rs!==null&&Il(Rs,i),bs!==null&&Il(bs,i),Ps!==null&&Il(Ps,i),Nl.forEach(s),Ll.forEach(s),u=0;u<Ns.length;u++)d=Ns[u],d.blockedOn===i&&(d.blockedOn=null);for(;0<Ns.length&&(u=Ns[0],u.blockedOn===null);)g_(u),u.blockedOn===null&&Ns.shift()}var fa=T.ReactCurrentBatchConfig,lc=!0;function VM(i,s,u,d){var v=$t,M=fa.transition;fa.transition=null;try{$t=1,Od(i,s,u,d)}finally{$t=v,fa.transition=M}}function GM(i,s,u,d){var v=$t,M=fa.transition;fa.transition=null;try{$t=4,Od(i,s,u,d)}finally{$t=v,fa.transition=M}}function Od(i,s,u,d){if(lc){var v=kd(i,s,u,d);if(v===null)th(i,s,d,uc,u),m_(i,d);else if(BM(v,i,s,u,d))d.stopPropagation();else if(m_(i,d),s&4&&-1<zM.indexOf(i)){for(;v!==null;){var M=Yl(v);if(M!==null&&f_(M),M=kd(i,s,u,d),M===null&&th(i,s,d,uc,u),M===v)break;v=M}v!==null&&d.stopPropagation()}else th(i,s,d,null,u)}}var uc=null;function kd(i,s,u,d){if(uc=null,i=G(d),i=Mo(i),i!==null)if(s=It(i),s===null)i=null;else if(u=s.tag,u===13){if(i=Zn(s),i!==null)return i;i=null}else if(u===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;i=null}else s!==i&&(i=null);return uc=i,null}function v_(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Be()){case Ge:return 1;case gt:return 4;case vt:case $e:return 16;case St:return 536870912;default:return 16}default:return 16}}var Ls=null,zd=null,cc=null;function x_(){if(cc)return cc;var i,s=zd,u=s.length,d,v="value"in Ls?Ls.value:Ls.textContent,M=v.length;for(i=0;i<u&&s[i]===v[i];i++);var C=u-i;for(d=1;d<=C&&s[u-d]===v[M-d];d++);return cc=v.slice(i,1<d?1-d:void 0)}function fc(i){var s=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&s===13&&(i=13)):i=s,i===10&&(i=13),32<=i||i===13?i:0}function dc(){return!0}function y_(){return!1}function Hi(i){function s(u,d,v,M,C){this._reactName=u,this._targetInst=v,this.type=d,this.nativeEvent=M,this.target=C,this.currentTarget=null;for(var B in i)i.hasOwnProperty(B)&&(u=i[B],this[B]=u?u(M):M[B]);return this.isDefaultPrevented=(M.defaultPrevented!=null?M.defaultPrevented:M.returnValue===!1)?dc:y_,this.isPropagationStopped=y_,this}return I(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var u=this.nativeEvent;u&&(u.preventDefault?u.preventDefault():typeof u.returnValue!="unknown"&&(u.returnValue=!1),this.isDefaultPrevented=dc)},stopPropagation:function(){var u=this.nativeEvent;u&&(u.stopPropagation?u.stopPropagation():typeof u.cancelBubble!="unknown"&&(u.cancelBubble=!0),this.isPropagationStopped=dc)},persist:function(){},isPersistent:dc}),s}var da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bd=Hi(da),Fl=I({},da,{view:0,detail:0}),WM=Hi(Fl),Hd,Vd,Ol,hc=I({},Fl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wd,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==Ol&&(Ol&&i.type==="mousemove"?(Hd=i.screenX-Ol.screenX,Vd=i.screenY-Ol.screenY):Vd=Hd=0,Ol=i),Hd)},movementY:function(i){return"movementY"in i?i.movementY:Vd}}),S_=Hi(hc),jM=I({},hc,{dataTransfer:0}),XM=Hi(jM),YM=I({},Fl,{relatedTarget:0}),Gd=Hi(YM),qM=I({},da,{animationName:0,elapsedTime:0,pseudoElement:0}),$M=Hi(qM),KM=I({},da,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),ZM=Hi(KM),QM=I({},da,{data:0}),M_=Hi(QM),JM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},e1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},t1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function n1(i){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(i):(i=t1[i])?!!s[i]:!1}function Wd(){return n1}var i1=I({},Fl,{key:function(i){if(i.key){var s=JM[i.key]||i.key;if(s!=="Unidentified")return s}return i.type==="keypress"?(i=fc(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?e1[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wd,charCode:function(i){return i.type==="keypress"?fc(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?fc(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),r1=Hi(i1),s1=I({},hc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),E_=Hi(s1),o1=I({},Fl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wd}),a1=Hi(o1),l1=I({},da,{propertyName:0,elapsedTime:0,pseudoElement:0}),u1=Hi(l1),c1=I({},hc,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),f1=Hi(c1),d1=[9,13,27,32],jd=c&&"CompositionEvent"in window,kl=null;c&&"documentMode"in document&&(kl=document.documentMode);var h1=c&&"TextEvent"in window&&!kl,w_=c&&(!jd||kl&&8<kl&&11>=kl),T_=" ",A_=!1;function C_(i,s){switch(i){case"keyup":return d1.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function R_(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var ha=!1;function p1(i,s){switch(i){case"compositionend":return R_(s);case"keypress":return s.which!==32?null:(A_=!0,T_);case"textInput":return i=s.data,i===T_&&A_?null:i;default:return null}}function m1(i,s){if(ha)return i==="compositionend"||!jd&&C_(i,s)?(i=x_(),cc=zd=Ls=null,ha=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return w_&&s.locale!=="ko"?null:s.data;default:return null}}var g1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function b_(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s==="input"?!!g1[i.type]:s==="textarea"}function P_(i,s,u,d){Oe(d),s=vc(s,"onChange"),0<s.length&&(u=new Bd("onChange","change",null,u,d),i.push({event:u,listeners:s}))}var zl=null,Bl=null;function _1(i){q_(i,0)}function pc(i){var s=va(i);if(rt(s))return i}function v1(i,s){if(i==="change")return s}var N_=!1;if(c){var Xd;if(c){var Yd="oninput"in document;if(!Yd){var L_=document.createElement("div");L_.setAttribute("oninput","return;"),Yd=typeof L_.oninput=="function"}Xd=Yd}else Xd=!1;N_=Xd&&(!document.documentMode||9<document.documentMode)}function D_(){zl&&(zl.detachEvent("onpropertychange",I_),Bl=zl=null)}function I_(i){if(i.propertyName==="value"&&pc(Bl)){var s=[];P_(s,Bl,i,G(i)),Je(_1,s)}}function x1(i,s,u){i==="focusin"?(D_(),zl=s,Bl=u,zl.attachEvent("onpropertychange",I_)):i==="focusout"&&D_()}function y1(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return pc(Bl)}function S1(i,s){if(i==="click")return pc(s)}function M1(i,s){if(i==="input"||i==="change")return pc(s)}function E1(i,s){return i===s&&(i!==0||1/i===1/s)||i!==i&&s!==s}var Ar=typeof Object.is=="function"?Object.is:E1;function Hl(i,s){if(Ar(i,s))return!0;if(typeof i!="object"||i===null||typeof s!="object"||s===null)return!1;var u=Object.keys(i),d=Object.keys(s);if(u.length!==d.length)return!1;for(d=0;d<u.length;d++){var v=u[d];if(!f.call(s,v)||!Ar(i[v],s[v]))return!1}return!0}function U_(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function F_(i,s){var u=U_(i);i=0;for(var d;u;){if(u.nodeType===3){if(d=i+u.textContent.length,i<=s&&d>=s)return{node:u,offset:s-i};i=d}e:{for(;u;){if(u.nextSibling){u=u.nextSibling;break e}u=u.parentNode}u=void 0}u=U_(u)}}function O_(i,s){return i&&s?i===s?!0:i&&i.nodeType===3?!1:s&&s.nodeType===3?O_(i,s.parentNode):"contains"in i?i.contains(s):i.compareDocumentPosition?!!(i.compareDocumentPosition(s)&16):!1:!1}function k_(){for(var i=window,s=Le();s instanceof i.HTMLIFrameElement;){try{var u=typeof s.contentWindow.location.href=="string"}catch{u=!1}if(u)i=s.contentWindow;else break;s=Le(i.document)}return s}function qd(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s&&(s==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||s==="textarea"||i.contentEditable==="true")}function w1(i){var s=k_(),u=i.focusedElem,d=i.selectionRange;if(s!==u&&u&&u.ownerDocument&&O_(u.ownerDocument.documentElement,u)){if(d!==null&&qd(u)){if(s=d.start,i=d.end,i===void 0&&(i=s),"selectionStart"in u)u.selectionStart=s,u.selectionEnd=Math.min(i,u.value.length);else if(i=(s=u.ownerDocument||document)&&s.defaultView||window,i.getSelection){i=i.getSelection();var v=u.textContent.length,M=Math.min(d.start,v);d=d.end===void 0?M:Math.min(d.end,v),!i.extend&&M>d&&(v=d,d=M,M=v),v=F_(u,M);var C=F_(u,d);v&&C&&(i.rangeCount!==1||i.anchorNode!==v.node||i.anchorOffset!==v.offset||i.focusNode!==C.node||i.focusOffset!==C.offset)&&(s=s.createRange(),s.setStart(v.node,v.offset),i.removeAllRanges(),M>d?(i.addRange(s),i.extend(C.node,C.offset)):(s.setEnd(C.node,C.offset),i.addRange(s)))}}for(s=[],i=u;i=i.parentNode;)i.nodeType===1&&s.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof u.focus=="function"&&u.focus(),u=0;u<s.length;u++)i=s[u],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var T1=c&&"documentMode"in document&&11>=document.documentMode,pa=null,$d=null,Vl=null,Kd=!1;function z_(i,s,u){var d=u.window===u?u.document:u.nodeType===9?u:u.ownerDocument;Kd||pa==null||pa!==Le(d)||(d=pa,"selectionStart"in d&&qd(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),Vl&&Hl(Vl,d)||(Vl=d,d=vc($d,"onSelect"),0<d.length&&(s=new Bd("onSelect","select",null,s,u),i.push({event:s,listeners:d}),s.target=pa)))}function mc(i,s){var u={};return u[i.toLowerCase()]=s.toLowerCase(),u["Webkit"+i]="webkit"+s,u["Moz"+i]="moz"+s,u}var ma={animationend:mc("Animation","AnimationEnd"),animationiteration:mc("Animation","AnimationIteration"),animationstart:mc("Animation","AnimationStart"),transitionend:mc("Transition","TransitionEnd")},Zd={},B_={};c&&(B_=document.createElement("div").style,"AnimationEvent"in window||(delete ma.animationend.animation,delete ma.animationiteration.animation,delete ma.animationstart.animation),"TransitionEvent"in window||delete ma.transitionend.transition);function gc(i){if(Zd[i])return Zd[i];if(!ma[i])return i;var s=ma[i],u;for(u in s)if(s.hasOwnProperty(u)&&u in B_)return Zd[i]=s[u];return i}var H_=gc("animationend"),V_=gc("animationiteration"),G_=gc("animationstart"),W_=gc("transitionend"),j_=new Map,X_="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ds(i,s){j_.set(i,s),a(s,[i])}for(var Qd=0;Qd<X_.length;Qd++){var Jd=X_[Qd],A1=Jd.toLowerCase(),C1=Jd[0].toUpperCase()+Jd.slice(1);Ds(A1,"on"+C1)}Ds(H_,"onAnimationEnd"),Ds(V_,"onAnimationIteration"),Ds(G_,"onAnimationStart"),Ds("dblclick","onDoubleClick"),Ds("focusin","onFocus"),Ds("focusout","onBlur"),Ds(W_,"onTransitionEnd"),l("onMouseEnter",["mouseout","mouseover"]),l("onMouseLeave",["mouseout","mouseover"]),l("onPointerEnter",["pointerout","pointerover"]),l("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Gl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),R1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Gl));function Y_(i,s,u){var d=i.type||"unknown-event";i.currentTarget=u,qt(d,s,void 0,i),i.currentTarget=null}function q_(i,s){s=(s&4)!==0;for(var u=0;u<i.length;u++){var d=i[u],v=d.event;d=d.listeners;e:{var M=void 0;if(s)for(var C=d.length-1;0<=C;C--){var B=d[C],W=B.instance,fe=B.currentTarget;if(B=B.listener,W!==M&&v.isPropagationStopped())break e;Y_(v,B,fe),M=W}else for(C=0;C<d.length;C++){if(B=d[C],W=B.instance,fe=B.currentTarget,B=B.listener,W!==M&&v.isPropagationStopped())break e;Y_(v,B,fe),M=W}}}if(wt)throw i=jt,wt=!1,jt=null,i}function ln(i,s){var u=s[ah];u===void 0&&(u=s[ah]=new Set);var d=i+"__bubble";u.has(d)||($_(s,i,2,!1),u.add(d))}function eh(i,s,u){var d=0;s&&(d|=4),$_(u,i,d,s)}var _c="_reactListening"+Math.random().toString(36).slice(2);function Wl(i){if(!i[_c]){i[_c]=!0,n.forEach(function(u){u!=="selectionchange"&&(R1.has(u)||eh(u,!1,i),eh(u,!0,i))});var s=i.nodeType===9?i:i.ownerDocument;s===null||s[_c]||(s[_c]=!0,eh("selectionchange",!1,s))}}function $_(i,s,u,d){switch(v_(s)){case 1:var v=VM;break;case 4:v=GM;break;default:v=Od}u=v.bind(null,s,u,i),v=void 0,!ze||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(v=!0),d?v!==void 0?i.addEventListener(s,u,{capture:!0,passive:v}):i.addEventListener(s,u,!0):v!==void 0?i.addEventListener(s,u,{passive:v}):i.addEventListener(s,u,!1)}function th(i,s,u,d,v){var M=d;if((s&1)===0&&(s&2)===0&&d!==null)e:for(;;){if(d===null)return;var C=d.tag;if(C===3||C===4){var B=d.stateNode.containerInfo;if(B===v||B.nodeType===8&&B.parentNode===v)break;if(C===4)for(C=d.return;C!==null;){var W=C.tag;if((W===3||W===4)&&(W=C.stateNode.containerInfo,W===v||W.nodeType===8&&W.parentNode===v))return;C=C.return}for(;B!==null;){if(C=Mo(B),C===null)return;if(W=C.tag,W===5||W===6){d=M=C;continue e}B=B.parentNode}}d=d.return}Je(function(){var fe=M,Te=G(u),Ae=[];e:{var Me=j_.get(i);if(Me!==void 0){var We=Bd,et=i;switch(i){case"keypress":if(fc(u)===0)break e;case"keydown":case"keyup":We=r1;break;case"focusin":et="focus",We=Gd;break;case"focusout":et="blur",We=Gd;break;case"beforeblur":case"afterblur":We=Gd;break;case"click":if(u.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":We=S_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":We=XM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":We=a1;break;case H_:case V_:case G_:We=$M;break;case W_:We=u1;break;case"scroll":We=WM;break;case"wheel":We=f1;break;case"copy":case"cut":case"paste":We=ZM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":We=E_}var it=(s&4)!==0,Sn=!it&&i==="scroll",te=it?Me!==null?Me+"Capture":null:Me;it=[];for(var q=fe,ae;q!==null;){ae=q;var Ne=ae.stateNode;if(ae.tag===5&&Ne!==null&&(ae=Ne,te!==null&&(Ne=xt(q,te),Ne!=null&&it.push(jl(q,Ne,ae)))),Sn)break;q=q.return}0<it.length&&(Me=new We(Me,et,null,u,Te),Ae.push({event:Me,listeners:it}))}}if((s&7)===0){e:{if(Me=i==="mouseover"||i==="pointerover",We=i==="mouseout"||i==="pointerout",Me&&u!==At&&(et=u.relatedTarget||u.fromElement)&&(Mo(et)||et[ns]))break e;if((We||Me)&&(Me=Te.window===Te?Te:(Me=Te.ownerDocument)?Me.defaultView||Me.parentWindow:window,We?(et=u.relatedTarget||u.toElement,We=fe,et=et?Mo(et):null,et!==null&&(Sn=It(et),et!==Sn||et.tag!==5&&et.tag!==6)&&(et=null)):(We=null,et=fe),We!==et)){if(it=S_,Ne="onMouseLeave",te="onMouseEnter",q="mouse",(i==="pointerout"||i==="pointerover")&&(it=E_,Ne="onPointerLeave",te="onPointerEnter",q="pointer"),Sn=We==null?Me:va(We),ae=et==null?Me:va(et),Me=new it(Ne,q+"leave",We,u,Te),Me.target=Sn,Me.relatedTarget=ae,Ne=null,Mo(Te)===fe&&(it=new it(te,q+"enter",et,u,Te),it.target=ae,it.relatedTarget=Sn,Ne=it),Sn=Ne,We&&et)t:{for(it=We,te=et,q=0,ae=it;ae;ae=ga(ae))q++;for(ae=0,Ne=te;Ne;Ne=ga(Ne))ae++;for(;0<q-ae;)it=ga(it),q--;for(;0<ae-q;)te=ga(te),ae--;for(;q--;){if(it===te||te!==null&&it===te.alternate)break t;it=ga(it),te=ga(te)}it=null}else it=null;We!==null&&K_(Ae,Me,We,it,!1),et!==null&&Sn!==null&&K_(Ae,Sn,et,it,!0)}}e:{if(Me=fe?va(fe):window,We=Me.nodeName&&Me.nodeName.toLowerCase(),We==="select"||We==="input"&&Me.type==="file")var ot=v1;else if(b_(Me))if(N_)ot=M1;else{ot=y1;var ht=x1}else(We=Me.nodeName)&&We.toLowerCase()==="input"&&(Me.type==="checkbox"||Me.type==="radio")&&(ot=S1);if(ot&&(ot=ot(i,fe))){P_(Ae,ot,u,Te);break e}ht&&ht(i,Me,fe),i==="focusout"&&(ht=Me._wrapperState)&&ht.controlled&&Me.type==="number"&&Et(Me,"number",Me.value)}switch(ht=fe?va(fe):window,i){case"focusin":(b_(ht)||ht.contentEditable==="true")&&(pa=ht,$d=fe,Vl=null);break;case"focusout":Vl=$d=pa=null;break;case"mousedown":Kd=!0;break;case"contextmenu":case"mouseup":case"dragend":Kd=!1,z_(Ae,u,Te);break;case"selectionchange":if(T1)break;case"keydown":case"keyup":z_(Ae,u,Te)}var pt;if(jd)e:{switch(i){case"compositionstart":var yt="onCompositionStart";break e;case"compositionend":yt="onCompositionEnd";break e;case"compositionupdate":yt="onCompositionUpdate";break e}yt=void 0}else ha?C_(i,u)&&(yt="onCompositionEnd"):i==="keydown"&&u.keyCode===229&&(yt="onCompositionStart");yt&&(w_&&u.locale!=="ko"&&(ha||yt!=="onCompositionStart"?yt==="onCompositionEnd"&&ha&&(pt=x_()):(Ls=Te,zd="value"in Ls?Ls.value:Ls.textContent,ha=!0)),ht=vc(fe,yt),0<ht.length&&(yt=new M_(yt,i,null,u,Te),Ae.push({event:yt,listeners:ht}),pt?yt.data=pt:(pt=R_(u),pt!==null&&(yt.data=pt)))),(pt=h1?p1(i,u):m1(i,u))&&(fe=vc(fe,"onBeforeInput"),0<fe.length&&(Te=new M_("onBeforeInput","beforeinput",null,u,Te),Ae.push({event:Te,listeners:fe}),Te.data=pt))}q_(Ae,s)})}function jl(i,s,u){return{instance:i,listener:s,currentTarget:u}}function vc(i,s){for(var u=s+"Capture",d=[];i!==null;){var v=i,M=v.stateNode;v.tag===5&&M!==null&&(v=M,M=xt(i,u),M!=null&&d.unshift(jl(i,M,v)),M=xt(i,s),M!=null&&d.push(jl(i,M,v))),i=i.return}return d}function ga(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function K_(i,s,u,d,v){for(var M=s._reactName,C=[];u!==null&&u!==d;){var B=u,W=B.alternate,fe=B.stateNode;if(W!==null&&W===d)break;B.tag===5&&fe!==null&&(B=fe,v?(W=xt(u,M),W!=null&&C.unshift(jl(u,W,B))):v||(W=xt(u,M),W!=null&&C.push(jl(u,W,B)))),u=u.return}C.length!==0&&i.push({event:s,listeners:C})}var b1=/\r\n?/g,P1=/\u0000|\uFFFD/g;function Z_(i){return(typeof i=="string"?i:""+i).replace(b1,`
`).replace(P1,"")}function xc(i,s,u){if(s=Z_(s),Z_(i)!==s&&u)throw Error(t(425))}function yc(){}var nh=null,ih=null;function rh(i,s){return i==="textarea"||i==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var sh=typeof setTimeout=="function"?setTimeout:void 0,N1=typeof clearTimeout=="function"?clearTimeout:void 0,Q_=typeof Promise=="function"?Promise:void 0,L1=typeof queueMicrotask=="function"?queueMicrotask:typeof Q_<"u"?function(i){return Q_.resolve(null).then(i).catch(D1)}:sh;function D1(i){setTimeout(function(){throw i})}function oh(i,s){var u=s,d=0;do{var v=u.nextSibling;if(i.removeChild(u),v&&v.nodeType===8)if(u=v.data,u==="/$"){if(d===0){i.removeChild(v),Ul(s);return}d--}else u!=="$"&&u!=="$?"&&u!=="$!"||d++;u=v}while(u);Ul(s)}function Is(i){for(;i!=null;i=i.nextSibling){var s=i.nodeType;if(s===1||s===3)break;if(s===8){if(s=i.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return i}function J_(i){i=i.previousSibling;for(var s=0;i;){if(i.nodeType===8){var u=i.data;if(u==="$"||u==="$!"||u==="$?"){if(s===0)return i;s--}else u==="/$"&&s++}i=i.previousSibling}return null}var _a=Math.random().toString(36).slice(2),Br="__reactFiber$"+_a,Xl="__reactProps$"+_a,ns="__reactContainer$"+_a,ah="__reactEvents$"+_a,I1="__reactListeners$"+_a,U1="__reactHandles$"+_a;function Mo(i){var s=i[Br];if(s)return s;for(var u=i.parentNode;u;){if(s=u[ns]||u[Br]){if(u=s.alternate,s.child!==null||u!==null&&u.child!==null)for(i=J_(i);i!==null;){if(u=i[Br])return u;i=J_(i)}return s}i=u,u=i.parentNode}return null}function Yl(i){return i=i[Br]||i[ns],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function va(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(t(33))}function Sc(i){return i[Xl]||null}var lh=[],xa=-1;function Us(i){return{current:i}}function un(i){0>xa||(i.current=lh[xa],lh[xa]=null,xa--)}function sn(i,s){xa++,lh[xa]=i.current,i.current=s}var Fs={},Jn=Us(Fs),wi=Us(!1),Eo=Fs;function ya(i,s){var u=i.type.contextTypes;if(!u)return Fs;var d=i.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===s)return d.__reactInternalMemoizedMaskedChildContext;var v={},M;for(M in u)v[M]=s[M];return d&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=s,i.__reactInternalMemoizedMaskedChildContext=v),v}function Ti(i){return i=i.childContextTypes,i!=null}function Mc(){un(wi),un(Jn)}function e0(i,s,u){if(Jn.current!==Fs)throw Error(t(168));sn(Jn,s),sn(wi,u)}function t0(i,s,u){var d=i.stateNode;if(s=s.childContextTypes,typeof d.getChildContext!="function")return u;d=d.getChildContext();for(var v in d)if(!(v in s))throw Error(t(108,ge(i)||"Unknown",v));return I({},u,d)}function Ec(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||Fs,Eo=Jn.current,sn(Jn,i),sn(wi,wi.current),!0}function n0(i,s,u){var d=i.stateNode;if(!d)throw Error(t(169));u?(i=t0(i,s,Eo),d.__reactInternalMemoizedMergedChildContext=i,un(wi),un(Jn),sn(Jn,i)):un(wi),sn(wi,u)}var is=null,wc=!1,uh=!1;function i0(i){is===null?is=[i]:is.push(i)}function F1(i){wc=!0,i0(i)}function Os(){if(!uh&&is!==null){uh=!0;var i=0,s=$t;try{var u=is;for($t=1;i<u.length;i++){var d=u[i];do d=d(!0);while(d!==null)}is=null,wc=!1}catch(v){throw is!==null&&(is=is.slice(i+1)),ie(Ge,Os),v}finally{$t=s,uh=!1}}return null}var Sa=[],Ma=0,Tc=null,Ac=0,sr=[],or=0,wo=null,rs=1,ss="";function To(i,s){Sa[Ma++]=Ac,Sa[Ma++]=Tc,Tc=i,Ac=s}function r0(i,s,u){sr[or++]=rs,sr[or++]=ss,sr[or++]=wo,wo=i;var d=rs;i=ss;var v=32-Tt(d)-1;d&=~(1<<v),u+=1;var M=32-Tt(s)+v;if(30<M){var C=v-v%5;M=(d&(1<<C)-1).toString(32),d>>=C,v-=C,rs=1<<32-Tt(s)+v|u<<v|d,ss=M+i}else rs=1<<M|u<<v|d,ss=i}function ch(i){i.return!==null&&(To(i,1),r0(i,1,0))}function fh(i){for(;i===Tc;)Tc=Sa[--Ma],Sa[Ma]=null,Ac=Sa[--Ma],Sa[Ma]=null;for(;i===wo;)wo=sr[--or],sr[or]=null,ss=sr[--or],sr[or]=null,rs=sr[--or],sr[or]=null}var Vi=null,Gi=null,cn=!1,Cr=null;function s0(i,s){var u=cr(5,null,null,0);u.elementType="DELETED",u.stateNode=s,u.return=i,s=i.deletions,s===null?(i.deletions=[u],i.flags|=16):s.push(u)}function o0(i,s){switch(i.tag){case 5:var u=i.type;return s=s.nodeType!==1||u.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(i.stateNode=s,Vi=i,Gi=Is(s.firstChild),!0):!1;case 6:return s=i.pendingProps===""||s.nodeType!==3?null:s,s!==null?(i.stateNode=s,Vi=i,Gi=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(u=wo!==null?{id:rs,overflow:ss}:null,i.memoizedState={dehydrated:s,treeContext:u,retryLane:1073741824},u=cr(18,null,null,0),u.stateNode=s,u.return=i,i.child=u,Vi=i,Gi=null,!0):!1;default:return!1}}function dh(i){return(i.mode&1)!==0&&(i.flags&128)===0}function hh(i){if(cn){var s=Gi;if(s){var u=s;if(!o0(i,s)){if(dh(i))throw Error(t(418));s=Is(u.nextSibling);var d=Vi;s&&o0(i,s)?s0(d,u):(i.flags=i.flags&-4097|2,cn=!1,Vi=i)}}else{if(dh(i))throw Error(t(418));i.flags=i.flags&-4097|2,cn=!1,Vi=i}}}function a0(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;Vi=i}function Cc(i){if(i!==Vi)return!1;if(!cn)return a0(i),cn=!0,!1;var s;if((s=i.tag!==3)&&!(s=i.tag!==5)&&(s=i.type,s=s!=="head"&&s!=="body"&&!rh(i.type,i.memoizedProps)),s&&(s=Gi)){if(dh(i))throw l0(),Error(t(418));for(;s;)s0(i,s),s=Is(s.nextSibling)}if(a0(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(t(317));e:{for(i=i.nextSibling,s=0;i;){if(i.nodeType===8){var u=i.data;if(u==="/$"){if(s===0){Gi=Is(i.nextSibling);break e}s--}else u!=="$"&&u!=="$!"&&u!=="$?"||s++}i=i.nextSibling}Gi=null}}else Gi=Vi?Is(i.stateNode.nextSibling):null;return!0}function l0(){for(var i=Gi;i;)i=Is(i.nextSibling)}function Ea(){Gi=Vi=null,cn=!1}function ph(i){Cr===null?Cr=[i]:Cr.push(i)}var O1=T.ReactCurrentBatchConfig;function ql(i,s,u){if(i=u.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(u._owner){if(u=u._owner,u){if(u.tag!==1)throw Error(t(309));var d=u.stateNode}if(!d)throw Error(t(147,i));var v=d,M=""+i;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===M?s.ref:(s=function(C){var B=v.refs;C===null?delete B[M]:B[M]=C},s._stringRef=M,s)}if(typeof i!="string")throw Error(t(284));if(!u._owner)throw Error(t(290,i))}return i}function Rc(i,s){throw i=Object.prototype.toString.call(s),Error(t(31,i==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":i))}function u0(i){var s=i._init;return s(i._payload)}function c0(i){function s(te,q){if(i){var ae=te.deletions;ae===null?(te.deletions=[q],te.flags|=16):ae.push(q)}}function u(te,q){if(!i)return null;for(;q!==null;)s(te,q),q=q.sibling;return null}function d(te,q){for(te=new Map;q!==null;)q.key!==null?te.set(q.key,q):te.set(q.index,q),q=q.sibling;return te}function v(te,q){return te=js(te,q),te.index=0,te.sibling=null,te}function M(te,q,ae){return te.index=ae,i?(ae=te.alternate,ae!==null?(ae=ae.index,ae<q?(te.flags|=2,q):ae):(te.flags|=2,q)):(te.flags|=1048576,q)}function C(te){return i&&te.alternate===null&&(te.flags|=2),te}function B(te,q,ae,Ne){return q===null||q.tag!==6?(q=sp(ae,te.mode,Ne),q.return=te,q):(q=v(q,ae),q.return=te,q)}function W(te,q,ae,Ne){var ot=ae.type;return ot===N?Te(te,q,ae.props.children,Ne,ae.key):q!==null&&(q.elementType===ot||typeof ot=="object"&&ot!==null&&ot.$$typeof===ee&&u0(ot)===q.type)?(Ne=v(q,ae.props),Ne.ref=ql(te,q,ae),Ne.return=te,Ne):(Ne=Qc(ae.type,ae.key,ae.props,null,te.mode,Ne),Ne.ref=ql(te,q,ae),Ne.return=te,Ne)}function fe(te,q,ae,Ne){return q===null||q.tag!==4||q.stateNode.containerInfo!==ae.containerInfo||q.stateNode.implementation!==ae.implementation?(q=op(ae,te.mode,Ne),q.return=te,q):(q=v(q,ae.children||[]),q.return=te,q)}function Te(te,q,ae,Ne,ot){return q===null||q.tag!==7?(q=Do(ae,te.mode,Ne,ot),q.return=te,q):(q=v(q,ae),q.return=te,q)}function Ae(te,q,ae){if(typeof q=="string"&&q!==""||typeof q=="number")return q=sp(""+q,te.mode,ae),q.return=te,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case F:return ae=Qc(q.type,q.key,q.props,null,te.mode,ae),ae.ref=ql(te,null,q),ae.return=te,ae;case U:return q=op(q,te.mode,ae),q.return=te,q;case ee:var Ne=q._init;return Ae(te,Ne(q._payload),ae)}if(qe(q)||le(q))return q=Do(q,te.mode,ae,null),q.return=te,q;Rc(te,q)}return null}function Me(te,q,ae,Ne){var ot=q!==null?q.key:null;if(typeof ae=="string"&&ae!==""||typeof ae=="number")return ot!==null?null:B(te,q,""+ae,Ne);if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case F:return ae.key===ot?W(te,q,ae,Ne):null;case U:return ae.key===ot?fe(te,q,ae,Ne):null;case ee:return ot=ae._init,Me(te,q,ot(ae._payload),Ne)}if(qe(ae)||le(ae))return ot!==null?null:Te(te,q,ae,Ne,null);Rc(te,ae)}return null}function We(te,q,ae,Ne,ot){if(typeof Ne=="string"&&Ne!==""||typeof Ne=="number")return te=te.get(ae)||null,B(q,te,""+Ne,ot);if(typeof Ne=="object"&&Ne!==null){switch(Ne.$$typeof){case F:return te=te.get(Ne.key===null?ae:Ne.key)||null,W(q,te,Ne,ot);case U:return te=te.get(Ne.key===null?ae:Ne.key)||null,fe(q,te,Ne,ot);case ee:var ht=Ne._init;return We(te,q,ae,ht(Ne._payload),ot)}if(qe(Ne)||le(Ne))return te=te.get(ae)||null,Te(q,te,Ne,ot,null);Rc(q,Ne)}return null}function et(te,q,ae,Ne){for(var ot=null,ht=null,pt=q,yt=q=0,Bn=null;pt!==null&&yt<ae.length;yt++){pt.index>yt?(Bn=pt,pt=null):Bn=pt.sibling;var Gt=Me(te,pt,ae[yt],Ne);if(Gt===null){pt===null&&(pt=Bn);break}i&&pt&&Gt.alternate===null&&s(te,pt),q=M(Gt,q,yt),ht===null?ot=Gt:ht.sibling=Gt,ht=Gt,pt=Bn}if(yt===ae.length)return u(te,pt),cn&&To(te,yt),ot;if(pt===null){for(;yt<ae.length;yt++)pt=Ae(te,ae[yt],Ne),pt!==null&&(q=M(pt,q,yt),ht===null?ot=pt:ht.sibling=pt,ht=pt);return cn&&To(te,yt),ot}for(pt=d(te,pt);yt<ae.length;yt++)Bn=We(pt,te,yt,ae[yt],Ne),Bn!==null&&(i&&Bn.alternate!==null&&pt.delete(Bn.key===null?yt:Bn.key),q=M(Bn,q,yt),ht===null?ot=Bn:ht.sibling=Bn,ht=Bn);return i&&pt.forEach(function(Xs){return s(te,Xs)}),cn&&To(te,yt),ot}function it(te,q,ae,Ne){var ot=le(ae);if(typeof ot!="function")throw Error(t(150));if(ae=ot.call(ae),ae==null)throw Error(t(151));for(var ht=ot=null,pt=q,yt=q=0,Bn=null,Gt=ae.next();pt!==null&&!Gt.done;yt++,Gt=ae.next()){pt.index>yt?(Bn=pt,pt=null):Bn=pt.sibling;var Xs=Me(te,pt,Gt.value,Ne);if(Xs===null){pt===null&&(pt=Bn);break}i&&pt&&Xs.alternate===null&&s(te,pt),q=M(Xs,q,yt),ht===null?ot=Xs:ht.sibling=Xs,ht=Xs,pt=Bn}if(Gt.done)return u(te,pt),cn&&To(te,yt),ot;if(pt===null){for(;!Gt.done;yt++,Gt=ae.next())Gt=Ae(te,Gt.value,Ne),Gt!==null&&(q=M(Gt,q,yt),ht===null?ot=Gt:ht.sibling=Gt,ht=Gt);return cn&&To(te,yt),ot}for(pt=d(te,pt);!Gt.done;yt++,Gt=ae.next())Gt=We(pt,te,yt,Gt.value,Ne),Gt!==null&&(i&&Gt.alternate!==null&&pt.delete(Gt.key===null?yt:Gt.key),q=M(Gt,q,yt),ht===null?ot=Gt:ht.sibling=Gt,ht=Gt);return i&&pt.forEach(function(gE){return s(te,gE)}),cn&&To(te,yt),ot}function Sn(te,q,ae,Ne){if(typeof ae=="object"&&ae!==null&&ae.type===N&&ae.key===null&&(ae=ae.props.children),typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case F:e:{for(var ot=ae.key,ht=q;ht!==null;){if(ht.key===ot){if(ot=ae.type,ot===N){if(ht.tag===7){u(te,ht.sibling),q=v(ht,ae.props.children),q.return=te,te=q;break e}}else if(ht.elementType===ot||typeof ot=="object"&&ot!==null&&ot.$$typeof===ee&&u0(ot)===ht.type){u(te,ht.sibling),q=v(ht,ae.props),q.ref=ql(te,ht,ae),q.return=te,te=q;break e}u(te,ht);break}else s(te,ht);ht=ht.sibling}ae.type===N?(q=Do(ae.props.children,te.mode,Ne,ae.key),q.return=te,te=q):(Ne=Qc(ae.type,ae.key,ae.props,null,te.mode,Ne),Ne.ref=ql(te,q,ae),Ne.return=te,te=Ne)}return C(te);case U:e:{for(ht=ae.key;q!==null;){if(q.key===ht)if(q.tag===4&&q.stateNode.containerInfo===ae.containerInfo&&q.stateNode.implementation===ae.implementation){u(te,q.sibling),q=v(q,ae.children||[]),q.return=te,te=q;break e}else{u(te,q);break}else s(te,q);q=q.sibling}q=op(ae,te.mode,Ne),q.return=te,te=q}return C(te);case ee:return ht=ae._init,Sn(te,q,ht(ae._payload),Ne)}if(qe(ae))return et(te,q,ae,Ne);if(le(ae))return it(te,q,ae,Ne);Rc(te,ae)}return typeof ae=="string"&&ae!==""||typeof ae=="number"?(ae=""+ae,q!==null&&q.tag===6?(u(te,q.sibling),q=v(q,ae),q.return=te,te=q):(u(te,q),q=sp(ae,te.mode,Ne),q.return=te,te=q),C(te)):u(te,q)}return Sn}var wa=c0(!0),f0=c0(!1),bc=Us(null),Pc=null,Ta=null,mh=null;function gh(){mh=Ta=Pc=null}function _h(i){var s=bc.current;un(bc),i._currentValue=s}function vh(i,s,u){for(;i!==null;){var d=i.alternate;if((i.childLanes&s)!==s?(i.childLanes|=s,d!==null&&(d.childLanes|=s)):d!==null&&(d.childLanes&s)!==s&&(d.childLanes|=s),i===u)break;i=i.return}}function Aa(i,s){Pc=i,mh=Ta=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&s)!==0&&(Ai=!0),i.firstContext=null)}function ar(i){var s=i._currentValue;if(mh!==i)if(i={context:i,memoizedValue:s,next:null},Ta===null){if(Pc===null)throw Error(t(308));Ta=i,Pc.dependencies={lanes:0,firstContext:i}}else Ta=Ta.next=i;return s}var Ao=null;function xh(i){Ao===null?Ao=[i]:Ao.push(i)}function d0(i,s,u,d){var v=s.interleaved;return v===null?(u.next=u,xh(s)):(u.next=v.next,v.next=u),s.interleaved=u,os(i,d)}function os(i,s){i.lanes|=s;var u=i.alternate;for(u!==null&&(u.lanes|=s),u=i,i=i.return;i!==null;)i.childLanes|=s,u=i.alternate,u!==null&&(u.childLanes|=s),u=i,i=i.return;return u.tag===3?u.stateNode:null}var ks=!1;function yh(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function h0(i,s){i=i.updateQueue,s.updateQueue===i&&(s.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function as(i,s){return{eventTime:i,lane:s,tag:0,payload:null,callback:null,next:null}}function zs(i,s,u){var d=i.updateQueue;if(d===null)return null;if(d=d.shared,(Bt&2)!==0){var v=d.pending;return v===null?s.next=s:(s.next=v.next,v.next=s),d.pending=s,os(i,u)}return v=d.interleaved,v===null?(s.next=s,xh(d)):(s.next=v.next,v.next=s),d.interleaved=s,os(i,u)}function Nc(i,s,u){if(s=s.updateQueue,s!==null&&(s=s.shared,(u&4194240)!==0)){var d=s.lanes;d&=i.pendingLanes,u|=d,s.lanes=u,Id(i,u)}}function p0(i,s){var u=i.updateQueue,d=i.alternate;if(d!==null&&(d=d.updateQueue,u===d)){var v=null,M=null;if(u=u.firstBaseUpdate,u!==null){do{var C={eventTime:u.eventTime,lane:u.lane,tag:u.tag,payload:u.payload,callback:u.callback,next:null};M===null?v=M=C:M=M.next=C,u=u.next}while(u!==null);M===null?v=M=s:M=M.next=s}else v=M=s;u={baseState:d.baseState,firstBaseUpdate:v,lastBaseUpdate:M,shared:d.shared,effects:d.effects},i.updateQueue=u;return}i=u.lastBaseUpdate,i===null?u.firstBaseUpdate=s:i.next=s,u.lastBaseUpdate=s}function Lc(i,s,u,d){var v=i.updateQueue;ks=!1;var M=v.firstBaseUpdate,C=v.lastBaseUpdate,B=v.shared.pending;if(B!==null){v.shared.pending=null;var W=B,fe=W.next;W.next=null,C===null?M=fe:C.next=fe,C=W;var Te=i.alternate;Te!==null&&(Te=Te.updateQueue,B=Te.lastBaseUpdate,B!==C&&(B===null?Te.firstBaseUpdate=fe:B.next=fe,Te.lastBaseUpdate=W))}if(M!==null){var Ae=v.baseState;C=0,Te=fe=W=null,B=M;do{var Me=B.lane,We=B.eventTime;if((d&Me)===Me){Te!==null&&(Te=Te.next={eventTime:We,lane:0,tag:B.tag,payload:B.payload,callback:B.callback,next:null});e:{var et=i,it=B;switch(Me=s,We=u,it.tag){case 1:if(et=it.payload,typeof et=="function"){Ae=et.call(We,Ae,Me);break e}Ae=et;break e;case 3:et.flags=et.flags&-65537|128;case 0:if(et=it.payload,Me=typeof et=="function"?et.call(We,Ae,Me):et,Me==null)break e;Ae=I({},Ae,Me);break e;case 2:ks=!0}}B.callback!==null&&B.lane!==0&&(i.flags|=64,Me=v.effects,Me===null?v.effects=[B]:Me.push(B))}else We={eventTime:We,lane:Me,tag:B.tag,payload:B.payload,callback:B.callback,next:null},Te===null?(fe=Te=We,W=Ae):Te=Te.next=We,C|=Me;if(B=B.next,B===null){if(B=v.shared.pending,B===null)break;Me=B,B=Me.next,Me.next=null,v.lastBaseUpdate=Me,v.shared.pending=null}}while(!0);if(Te===null&&(W=Ae),v.baseState=W,v.firstBaseUpdate=fe,v.lastBaseUpdate=Te,s=v.shared.interleaved,s!==null){v=s;do C|=v.lane,v=v.next;while(v!==s)}else M===null&&(v.shared.lanes=0);bo|=C,i.lanes=C,i.memoizedState=Ae}}function m0(i,s,u){if(i=s.effects,s.effects=null,i!==null)for(s=0;s<i.length;s++){var d=i[s],v=d.callback;if(v!==null){if(d.callback=null,d=u,typeof v!="function")throw Error(t(191,v));v.call(d)}}}var $l={},Hr=Us($l),Kl=Us($l),Zl=Us($l);function Co(i){if(i===$l)throw Error(t(174));return i}function Sh(i,s){switch(sn(Zl,s),sn(Kl,i),sn(Hr,$l),i=s.nodeType,i){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:Ce(null,"");break;default:i=i===8?s.parentNode:s,s=i.namespaceURI||null,i=i.tagName,s=Ce(s,i)}un(Hr),sn(Hr,s)}function Ca(){un(Hr),un(Kl),un(Zl)}function g0(i){Co(Zl.current);var s=Co(Hr.current),u=Ce(s,i.type);s!==u&&(sn(Kl,i),sn(Hr,u))}function Mh(i){Kl.current===i&&(un(Hr),un(Kl))}var dn=Us(0);function Dc(i){for(var s=i;s!==null;){if(s.tag===13){var u=s.memoizedState;if(u!==null&&(u=u.dehydrated,u===null||u.data==="$?"||u.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var Eh=[];function wh(){for(var i=0;i<Eh.length;i++)Eh[i]._workInProgressVersionPrimary=null;Eh.length=0}var Ic=T.ReactCurrentDispatcher,Th=T.ReactCurrentBatchConfig,Ro=0,hn=null,Nn=null,kn=null,Uc=!1,Ql=!1,Jl=0,k1=0;function ei(){throw Error(t(321))}function Ah(i,s){if(s===null)return!1;for(var u=0;u<s.length&&u<i.length;u++)if(!Ar(i[u],s[u]))return!1;return!0}function Ch(i,s,u,d,v,M){if(Ro=M,hn=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,Ic.current=i===null||i.memoizedState===null?V1:G1,i=u(d,v),Ql){M=0;do{if(Ql=!1,Jl=0,25<=M)throw Error(t(301));M+=1,kn=Nn=null,s.updateQueue=null,Ic.current=W1,i=u(d,v)}while(Ql)}if(Ic.current=kc,s=Nn!==null&&Nn.next!==null,Ro=0,kn=Nn=hn=null,Uc=!1,s)throw Error(t(300));return i}function Rh(){var i=Jl!==0;return Jl=0,i}function Vr(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return kn===null?hn.memoizedState=kn=i:kn=kn.next=i,kn}function lr(){if(Nn===null){var i=hn.alternate;i=i!==null?i.memoizedState:null}else i=Nn.next;var s=kn===null?hn.memoizedState:kn.next;if(s!==null)kn=s,Nn=i;else{if(i===null)throw Error(t(310));Nn=i,i={memoizedState:Nn.memoizedState,baseState:Nn.baseState,baseQueue:Nn.baseQueue,queue:Nn.queue,next:null},kn===null?hn.memoizedState=kn=i:kn=kn.next=i}return kn}function eu(i,s){return typeof s=="function"?s(i):s}function bh(i){var s=lr(),u=s.queue;if(u===null)throw Error(t(311));u.lastRenderedReducer=i;var d=Nn,v=d.baseQueue,M=u.pending;if(M!==null){if(v!==null){var C=v.next;v.next=M.next,M.next=C}d.baseQueue=v=M,u.pending=null}if(v!==null){M=v.next,d=d.baseState;var B=C=null,W=null,fe=M;do{var Te=fe.lane;if((Ro&Te)===Te)W!==null&&(W=W.next={lane:0,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null}),d=fe.hasEagerState?fe.eagerState:i(d,fe.action);else{var Ae={lane:Te,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null};W===null?(B=W=Ae,C=d):W=W.next=Ae,hn.lanes|=Te,bo|=Te}fe=fe.next}while(fe!==null&&fe!==M);W===null?C=d:W.next=B,Ar(d,s.memoizedState)||(Ai=!0),s.memoizedState=d,s.baseState=C,s.baseQueue=W,u.lastRenderedState=d}if(i=u.interleaved,i!==null){v=i;do M=v.lane,hn.lanes|=M,bo|=M,v=v.next;while(v!==i)}else v===null&&(u.lanes=0);return[s.memoizedState,u.dispatch]}function Ph(i){var s=lr(),u=s.queue;if(u===null)throw Error(t(311));u.lastRenderedReducer=i;var d=u.dispatch,v=u.pending,M=s.memoizedState;if(v!==null){u.pending=null;var C=v=v.next;do M=i(M,C.action),C=C.next;while(C!==v);Ar(M,s.memoizedState)||(Ai=!0),s.memoizedState=M,s.baseQueue===null&&(s.baseState=M),u.lastRenderedState=M}return[M,d]}function _0(){}function v0(i,s){var u=hn,d=lr(),v=s(),M=!Ar(d.memoizedState,v);if(M&&(d.memoizedState=v,Ai=!0),d=d.queue,Nh(S0.bind(null,u,d,i),[i]),d.getSnapshot!==s||M||kn!==null&&kn.memoizedState.tag&1){if(u.flags|=2048,tu(9,y0.bind(null,u,d,v,s),void 0,null),zn===null)throw Error(t(349));(Ro&30)!==0||x0(u,s,v)}return v}function x0(i,s,u){i.flags|=16384,i={getSnapshot:s,value:u},s=hn.updateQueue,s===null?(s={lastEffect:null,stores:null},hn.updateQueue=s,s.stores=[i]):(u=s.stores,u===null?s.stores=[i]:u.push(i))}function y0(i,s,u,d){s.value=u,s.getSnapshot=d,M0(s)&&E0(i)}function S0(i,s,u){return u(function(){M0(s)&&E0(i)})}function M0(i){var s=i.getSnapshot;i=i.value;try{var u=s();return!Ar(i,u)}catch{return!0}}function E0(i){var s=os(i,1);s!==null&&Nr(s,i,1,-1)}function w0(i){var s=Vr();return typeof i=="function"&&(i=i()),s.memoizedState=s.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:eu,lastRenderedState:i},s.queue=i,i=i.dispatch=H1.bind(null,hn,i),[s.memoizedState,i]}function tu(i,s,u,d){return i={tag:i,create:s,destroy:u,deps:d,next:null},s=hn.updateQueue,s===null?(s={lastEffect:null,stores:null},hn.updateQueue=s,s.lastEffect=i.next=i):(u=s.lastEffect,u===null?s.lastEffect=i.next=i:(d=u.next,u.next=i,i.next=d,s.lastEffect=i)),i}function T0(){return lr().memoizedState}function Fc(i,s,u,d){var v=Vr();hn.flags|=i,v.memoizedState=tu(1|s,u,void 0,d===void 0?null:d)}function Oc(i,s,u,d){var v=lr();d=d===void 0?null:d;var M=void 0;if(Nn!==null){var C=Nn.memoizedState;if(M=C.destroy,d!==null&&Ah(d,C.deps)){v.memoizedState=tu(s,u,M,d);return}}hn.flags|=i,v.memoizedState=tu(1|s,u,M,d)}function A0(i,s){return Fc(8390656,8,i,s)}function Nh(i,s){return Oc(2048,8,i,s)}function C0(i,s){return Oc(4,2,i,s)}function R0(i,s){return Oc(4,4,i,s)}function b0(i,s){if(typeof s=="function")return i=i(),s(i),function(){s(null)};if(s!=null)return i=i(),s.current=i,function(){s.current=null}}function P0(i,s,u){return u=u!=null?u.concat([i]):null,Oc(4,4,b0.bind(null,s,i),u)}function Lh(){}function N0(i,s){var u=lr();s=s===void 0?null:s;var d=u.memoizedState;return d!==null&&s!==null&&Ah(s,d[1])?d[0]:(u.memoizedState=[i,s],i)}function L0(i,s){var u=lr();s=s===void 0?null:s;var d=u.memoizedState;return d!==null&&s!==null&&Ah(s,d[1])?d[0]:(i=i(),u.memoizedState=[i,s],i)}function D0(i,s,u){return(Ro&21)===0?(i.baseState&&(i.baseState=!1,Ai=!0),i.memoizedState=u):(Ar(u,s)||(u=fi(),hn.lanes|=u,bo|=u,i.baseState=!0),s)}function z1(i,s){var u=$t;$t=u!==0&&4>u?u:4,i(!0);var d=Th.transition;Th.transition={};try{i(!1),s()}finally{$t=u,Th.transition=d}}function I0(){return lr().memoizedState}function B1(i,s,u){var d=Gs(i);if(u={lane:d,action:u,hasEagerState:!1,eagerState:null,next:null},U0(i))F0(s,u);else if(u=d0(i,s,u,d),u!==null){var v=hi();Nr(u,i,d,v),O0(u,s,d)}}function H1(i,s,u){var d=Gs(i),v={lane:d,action:u,hasEagerState:!1,eagerState:null,next:null};if(U0(i))F0(s,v);else{var M=i.alternate;if(i.lanes===0&&(M===null||M.lanes===0)&&(M=s.lastRenderedReducer,M!==null))try{var C=s.lastRenderedState,B=M(C,u);if(v.hasEagerState=!0,v.eagerState=B,Ar(B,C)){var W=s.interleaved;W===null?(v.next=v,xh(s)):(v.next=W.next,W.next=v),s.interleaved=v;return}}catch{}finally{}u=d0(i,s,v,d),u!==null&&(v=hi(),Nr(u,i,d,v),O0(u,s,d))}}function U0(i){var s=i.alternate;return i===hn||s!==null&&s===hn}function F0(i,s){Ql=Uc=!0;var u=i.pending;u===null?s.next=s:(s.next=u.next,u.next=s),i.pending=s}function O0(i,s,u){if((u&4194240)!==0){var d=s.lanes;d&=i.pendingLanes,u|=d,s.lanes=u,Id(i,u)}}var kc={readContext:ar,useCallback:ei,useContext:ei,useEffect:ei,useImperativeHandle:ei,useInsertionEffect:ei,useLayoutEffect:ei,useMemo:ei,useReducer:ei,useRef:ei,useState:ei,useDebugValue:ei,useDeferredValue:ei,useTransition:ei,useMutableSource:ei,useSyncExternalStore:ei,useId:ei,unstable_isNewReconciler:!1},V1={readContext:ar,useCallback:function(i,s){return Vr().memoizedState=[i,s===void 0?null:s],i},useContext:ar,useEffect:A0,useImperativeHandle:function(i,s,u){return u=u!=null?u.concat([i]):null,Fc(4194308,4,b0.bind(null,s,i),u)},useLayoutEffect:function(i,s){return Fc(4194308,4,i,s)},useInsertionEffect:function(i,s){return Fc(4,2,i,s)},useMemo:function(i,s){var u=Vr();return s=s===void 0?null:s,i=i(),u.memoizedState=[i,s],i},useReducer:function(i,s,u){var d=Vr();return s=u!==void 0?u(s):s,d.memoizedState=d.baseState=s,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:s},d.queue=i,i=i.dispatch=B1.bind(null,hn,i),[d.memoizedState,i]},useRef:function(i){var s=Vr();return i={current:i},s.memoizedState=i},useState:w0,useDebugValue:Lh,useDeferredValue:function(i){return Vr().memoizedState=i},useTransition:function(){var i=w0(!1),s=i[0];return i=z1.bind(null,i[1]),Vr().memoizedState=i,[s,i]},useMutableSource:function(){},useSyncExternalStore:function(i,s,u){var d=hn,v=Vr();if(cn){if(u===void 0)throw Error(t(407));u=u()}else{if(u=s(),zn===null)throw Error(t(349));(Ro&30)!==0||x0(d,s,u)}v.memoizedState=u;var M={value:u,getSnapshot:s};return v.queue=M,A0(S0.bind(null,d,M,i),[i]),d.flags|=2048,tu(9,y0.bind(null,d,M,u,s),void 0,null),u},useId:function(){var i=Vr(),s=zn.identifierPrefix;if(cn){var u=ss,d=rs;u=(d&~(1<<32-Tt(d)-1)).toString(32)+u,s=":"+s+"R"+u,u=Jl++,0<u&&(s+="H"+u.toString(32)),s+=":"}else u=k1++,s=":"+s+"r"+u.toString(32)+":";return i.memoizedState=s},unstable_isNewReconciler:!1},G1={readContext:ar,useCallback:N0,useContext:ar,useEffect:Nh,useImperativeHandle:P0,useInsertionEffect:C0,useLayoutEffect:R0,useMemo:L0,useReducer:bh,useRef:T0,useState:function(){return bh(eu)},useDebugValue:Lh,useDeferredValue:function(i){var s=lr();return D0(s,Nn.memoizedState,i)},useTransition:function(){var i=bh(eu)[0],s=lr().memoizedState;return[i,s]},useMutableSource:_0,useSyncExternalStore:v0,useId:I0,unstable_isNewReconciler:!1},W1={readContext:ar,useCallback:N0,useContext:ar,useEffect:Nh,useImperativeHandle:P0,useInsertionEffect:C0,useLayoutEffect:R0,useMemo:L0,useReducer:Ph,useRef:T0,useState:function(){return Ph(eu)},useDebugValue:Lh,useDeferredValue:function(i){var s=lr();return Nn===null?s.memoizedState=i:D0(s,Nn.memoizedState,i)},useTransition:function(){var i=Ph(eu)[0],s=lr().memoizedState;return[i,s]},useMutableSource:_0,useSyncExternalStore:v0,useId:I0,unstable_isNewReconciler:!1};function Rr(i,s){if(i&&i.defaultProps){s=I({},s),i=i.defaultProps;for(var u in i)s[u]===void 0&&(s[u]=i[u]);return s}return s}function Dh(i,s,u,d){s=i.memoizedState,u=u(d,s),u=u==null?s:I({},s,u),i.memoizedState=u,i.lanes===0&&(i.updateQueue.baseState=u)}var zc={isMounted:function(i){return(i=i._reactInternals)?It(i)===i:!1},enqueueSetState:function(i,s,u){i=i._reactInternals;var d=hi(),v=Gs(i),M=as(d,v);M.payload=s,u!=null&&(M.callback=u),s=zs(i,M,v),s!==null&&(Nr(s,i,v,d),Nc(s,i,v))},enqueueReplaceState:function(i,s,u){i=i._reactInternals;var d=hi(),v=Gs(i),M=as(d,v);M.tag=1,M.payload=s,u!=null&&(M.callback=u),s=zs(i,M,v),s!==null&&(Nr(s,i,v,d),Nc(s,i,v))},enqueueForceUpdate:function(i,s){i=i._reactInternals;var u=hi(),d=Gs(i),v=as(u,d);v.tag=2,s!=null&&(v.callback=s),s=zs(i,v,d),s!==null&&(Nr(s,i,d,u),Nc(s,i,d))}};function k0(i,s,u,d,v,M,C){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(d,M,C):s.prototype&&s.prototype.isPureReactComponent?!Hl(u,d)||!Hl(v,M):!0}function z0(i,s,u){var d=!1,v=Fs,M=s.contextType;return typeof M=="object"&&M!==null?M=ar(M):(v=Ti(s)?Eo:Jn.current,d=s.contextTypes,M=(d=d!=null)?ya(i,v):Fs),s=new s(u,M),i.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=zc,i.stateNode=s,s._reactInternals=i,d&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=v,i.__reactInternalMemoizedMaskedChildContext=M),s}function B0(i,s,u,d){i=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(u,d),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(u,d),s.state!==i&&zc.enqueueReplaceState(s,s.state,null)}function Ih(i,s,u,d){var v=i.stateNode;v.props=u,v.state=i.memoizedState,v.refs={},yh(i);var M=s.contextType;typeof M=="object"&&M!==null?v.context=ar(M):(M=Ti(s)?Eo:Jn.current,v.context=ya(i,M)),v.state=i.memoizedState,M=s.getDerivedStateFromProps,typeof M=="function"&&(Dh(i,s,M,u),v.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof v.getSnapshotBeforeUpdate=="function"||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(s=v.state,typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount(),s!==v.state&&zc.enqueueReplaceState(v,v.state,null),Lc(i,u,v,d),v.state=i.memoizedState),typeof v.componentDidMount=="function"&&(i.flags|=4194308)}function Ra(i,s){try{var u="",d=s;do u+=me(d),d=d.return;while(d);var v=u}catch(M){v=`
Error generating stack: `+M.message+`
`+M.stack}return{value:i,source:s,stack:v,digest:null}}function Uh(i,s,u){return{value:i,source:null,stack:u??null,digest:s??null}}function Fh(i,s){try{console.error(s.value)}catch(u){setTimeout(function(){throw u})}}var j1=typeof WeakMap=="function"?WeakMap:Map;function H0(i,s,u){u=as(-1,u),u.tag=3,u.payload={element:null};var d=s.value;return u.callback=function(){Xc||(Xc=!0,Zh=d),Fh(i,s)},u}function V0(i,s,u){u=as(-1,u),u.tag=3;var d=i.type.getDerivedStateFromError;if(typeof d=="function"){var v=s.value;u.payload=function(){return d(v)},u.callback=function(){Fh(i,s)}}var M=i.stateNode;return M!==null&&typeof M.componentDidCatch=="function"&&(u.callback=function(){Fh(i,s),typeof d!="function"&&(Hs===null?Hs=new Set([this]):Hs.add(this));var C=s.stack;this.componentDidCatch(s.value,{componentStack:C!==null?C:""})}),u}function G0(i,s,u){var d=i.pingCache;if(d===null){d=i.pingCache=new j1;var v=new Set;d.set(s,v)}else v=d.get(s),v===void 0&&(v=new Set,d.set(s,v));v.has(u)||(v.add(u),i=sE.bind(null,i,s,u),s.then(i,i))}function W0(i){do{var s;if((s=i.tag===13)&&(s=i.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return i;i=i.return}while(i!==null);return null}function j0(i,s,u,d,v){return(i.mode&1)===0?(i===s?i.flags|=65536:(i.flags|=128,u.flags|=131072,u.flags&=-52805,u.tag===1&&(u.alternate===null?u.tag=17:(s=as(-1,1),s.tag=2,zs(u,s,1))),u.lanes|=1),i):(i.flags|=65536,i.lanes=v,i)}var X1=T.ReactCurrentOwner,Ai=!1;function di(i,s,u,d){s.child=i===null?f0(s,null,u,d):wa(s,i.child,u,d)}function X0(i,s,u,d,v){u=u.render;var M=s.ref;return Aa(s,v),d=Ch(i,s,u,d,M,v),u=Rh(),i!==null&&!Ai?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~v,ls(i,s,v)):(cn&&u&&ch(s),s.flags|=1,di(i,s,d,v),s.child)}function Y0(i,s,u,d,v){if(i===null){var M=u.type;return typeof M=="function"&&!rp(M)&&M.defaultProps===void 0&&u.compare===null&&u.defaultProps===void 0?(s.tag=15,s.type=M,q0(i,s,M,d,v)):(i=Qc(u.type,null,d,s,s.mode,v),i.ref=s.ref,i.return=s,s.child=i)}if(M=i.child,(i.lanes&v)===0){var C=M.memoizedProps;if(u=u.compare,u=u!==null?u:Hl,u(C,d)&&i.ref===s.ref)return ls(i,s,v)}return s.flags|=1,i=js(M,d),i.ref=s.ref,i.return=s,s.child=i}function q0(i,s,u,d,v){if(i!==null){var M=i.memoizedProps;if(Hl(M,d)&&i.ref===s.ref)if(Ai=!1,s.pendingProps=d=M,(i.lanes&v)!==0)(i.flags&131072)!==0&&(Ai=!0);else return s.lanes=i.lanes,ls(i,s,v)}return Oh(i,s,u,d,v)}function $0(i,s,u){var d=s.pendingProps,v=d.children,M=i!==null?i.memoizedState:null;if(d.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},sn(Pa,Wi),Wi|=u;else{if((u&1073741824)===0)return i=M!==null?M.baseLanes|u:u,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:i,cachePool:null,transitions:null},s.updateQueue=null,sn(Pa,Wi),Wi|=i,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},d=M!==null?M.baseLanes:u,sn(Pa,Wi),Wi|=d}else M!==null?(d=M.baseLanes|u,s.memoizedState=null):d=u,sn(Pa,Wi),Wi|=d;return di(i,s,v,u),s.child}function K0(i,s){var u=s.ref;(i===null&&u!==null||i!==null&&i.ref!==u)&&(s.flags|=512,s.flags|=2097152)}function Oh(i,s,u,d,v){var M=Ti(u)?Eo:Jn.current;return M=ya(s,M),Aa(s,v),u=Ch(i,s,u,d,M,v),d=Rh(),i!==null&&!Ai?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~v,ls(i,s,v)):(cn&&d&&ch(s),s.flags|=1,di(i,s,u,v),s.child)}function Z0(i,s,u,d,v){if(Ti(u)){var M=!0;Ec(s)}else M=!1;if(Aa(s,v),s.stateNode===null)Hc(i,s),z0(s,u,d),Ih(s,u,d,v),d=!0;else if(i===null){var C=s.stateNode,B=s.memoizedProps;C.props=B;var W=C.context,fe=u.contextType;typeof fe=="object"&&fe!==null?fe=ar(fe):(fe=Ti(u)?Eo:Jn.current,fe=ya(s,fe));var Te=u.getDerivedStateFromProps,Ae=typeof Te=="function"||typeof C.getSnapshotBeforeUpdate=="function";Ae||typeof C.UNSAFE_componentWillReceiveProps!="function"&&typeof C.componentWillReceiveProps!="function"||(B!==d||W!==fe)&&B0(s,C,d,fe),ks=!1;var Me=s.memoizedState;C.state=Me,Lc(s,d,C,v),W=s.memoizedState,B!==d||Me!==W||wi.current||ks?(typeof Te=="function"&&(Dh(s,u,Te,d),W=s.memoizedState),(B=ks||k0(s,u,B,d,Me,W,fe))?(Ae||typeof C.UNSAFE_componentWillMount!="function"&&typeof C.componentWillMount!="function"||(typeof C.componentWillMount=="function"&&C.componentWillMount(),typeof C.UNSAFE_componentWillMount=="function"&&C.UNSAFE_componentWillMount()),typeof C.componentDidMount=="function"&&(s.flags|=4194308)):(typeof C.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=d,s.memoizedState=W),C.props=d,C.state=W,C.context=fe,d=B):(typeof C.componentDidMount=="function"&&(s.flags|=4194308),d=!1)}else{C=s.stateNode,h0(i,s),B=s.memoizedProps,fe=s.type===s.elementType?B:Rr(s.type,B),C.props=fe,Ae=s.pendingProps,Me=C.context,W=u.contextType,typeof W=="object"&&W!==null?W=ar(W):(W=Ti(u)?Eo:Jn.current,W=ya(s,W));var We=u.getDerivedStateFromProps;(Te=typeof We=="function"||typeof C.getSnapshotBeforeUpdate=="function")||typeof C.UNSAFE_componentWillReceiveProps!="function"&&typeof C.componentWillReceiveProps!="function"||(B!==Ae||Me!==W)&&B0(s,C,d,W),ks=!1,Me=s.memoizedState,C.state=Me,Lc(s,d,C,v);var et=s.memoizedState;B!==Ae||Me!==et||wi.current||ks?(typeof We=="function"&&(Dh(s,u,We,d),et=s.memoizedState),(fe=ks||k0(s,u,fe,d,Me,et,W)||!1)?(Te||typeof C.UNSAFE_componentWillUpdate!="function"&&typeof C.componentWillUpdate!="function"||(typeof C.componentWillUpdate=="function"&&C.componentWillUpdate(d,et,W),typeof C.UNSAFE_componentWillUpdate=="function"&&C.UNSAFE_componentWillUpdate(d,et,W)),typeof C.componentDidUpdate=="function"&&(s.flags|=4),typeof C.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof C.componentDidUpdate!="function"||B===i.memoizedProps&&Me===i.memoizedState||(s.flags|=4),typeof C.getSnapshotBeforeUpdate!="function"||B===i.memoizedProps&&Me===i.memoizedState||(s.flags|=1024),s.memoizedProps=d,s.memoizedState=et),C.props=d,C.state=et,C.context=W,d=fe):(typeof C.componentDidUpdate!="function"||B===i.memoizedProps&&Me===i.memoizedState||(s.flags|=4),typeof C.getSnapshotBeforeUpdate!="function"||B===i.memoizedProps&&Me===i.memoizedState||(s.flags|=1024),d=!1)}return kh(i,s,u,d,M,v)}function kh(i,s,u,d,v,M){K0(i,s);var C=(s.flags&128)!==0;if(!d&&!C)return v&&n0(s,u,!1),ls(i,s,M);d=s.stateNode,X1.current=s;var B=C&&typeof u.getDerivedStateFromError!="function"?null:d.render();return s.flags|=1,i!==null&&C?(s.child=wa(s,i.child,null,M),s.child=wa(s,null,B,M)):di(i,s,B,M),s.memoizedState=d.state,v&&n0(s,u,!0),s.child}function Q0(i){var s=i.stateNode;s.pendingContext?e0(i,s.pendingContext,s.pendingContext!==s.context):s.context&&e0(i,s.context,!1),Sh(i,s.containerInfo)}function J0(i,s,u,d,v){return Ea(),ph(v),s.flags|=256,di(i,s,u,d),s.child}var zh={dehydrated:null,treeContext:null,retryLane:0};function Bh(i){return{baseLanes:i,cachePool:null,transitions:null}}function ev(i,s,u){var d=s.pendingProps,v=dn.current,M=!1,C=(s.flags&128)!==0,B;if((B=C)||(B=i!==null&&i.memoizedState===null?!1:(v&2)!==0),B?(M=!0,s.flags&=-129):(i===null||i.memoizedState!==null)&&(v|=1),sn(dn,v&1),i===null)return hh(s),i=s.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((s.mode&1)===0?s.lanes=1:i.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(C=d.children,i=d.fallback,M?(d=s.mode,M=s.child,C={mode:"hidden",children:C},(d&1)===0&&M!==null?(M.childLanes=0,M.pendingProps=C):M=Jc(C,d,0,null),i=Do(i,d,u,null),M.return=s,i.return=s,M.sibling=i,s.child=M,s.child.memoizedState=Bh(u),s.memoizedState=zh,i):Hh(s,C));if(v=i.memoizedState,v!==null&&(B=v.dehydrated,B!==null))return Y1(i,s,C,d,B,v,u);if(M){M=d.fallback,C=s.mode,v=i.child,B=v.sibling;var W={mode:"hidden",children:d.children};return(C&1)===0&&s.child!==v?(d=s.child,d.childLanes=0,d.pendingProps=W,s.deletions=null):(d=js(v,W),d.subtreeFlags=v.subtreeFlags&14680064),B!==null?M=js(B,M):(M=Do(M,C,u,null),M.flags|=2),M.return=s,d.return=s,d.sibling=M,s.child=d,d=M,M=s.child,C=i.child.memoizedState,C=C===null?Bh(u):{baseLanes:C.baseLanes|u,cachePool:null,transitions:C.transitions},M.memoizedState=C,M.childLanes=i.childLanes&~u,s.memoizedState=zh,d}return M=i.child,i=M.sibling,d=js(M,{mode:"visible",children:d.children}),(s.mode&1)===0&&(d.lanes=u),d.return=s,d.sibling=null,i!==null&&(u=s.deletions,u===null?(s.deletions=[i],s.flags|=16):u.push(i)),s.child=d,s.memoizedState=null,d}function Hh(i,s){return s=Jc({mode:"visible",children:s},i.mode,0,null),s.return=i,i.child=s}function Bc(i,s,u,d){return d!==null&&ph(d),wa(s,i.child,null,u),i=Hh(s,s.pendingProps.children),i.flags|=2,s.memoizedState=null,i}function Y1(i,s,u,d,v,M,C){if(u)return s.flags&256?(s.flags&=-257,d=Uh(Error(t(422))),Bc(i,s,C,d)):s.memoizedState!==null?(s.child=i.child,s.flags|=128,null):(M=d.fallback,v=s.mode,d=Jc({mode:"visible",children:d.children},v,0,null),M=Do(M,v,C,null),M.flags|=2,d.return=s,M.return=s,d.sibling=M,s.child=d,(s.mode&1)!==0&&wa(s,i.child,null,C),s.child.memoizedState=Bh(C),s.memoizedState=zh,M);if((s.mode&1)===0)return Bc(i,s,C,null);if(v.data==="$!"){if(d=v.nextSibling&&v.nextSibling.dataset,d)var B=d.dgst;return d=B,M=Error(t(419)),d=Uh(M,d,void 0),Bc(i,s,C,d)}if(B=(C&i.childLanes)!==0,Ai||B){if(d=zn,d!==null){switch(C&-C){case 4:v=2;break;case 16:v=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:v=32;break;case 536870912:v=268435456;break;default:v=0}v=(v&(d.suspendedLanes|C))!==0?0:v,v!==0&&v!==M.retryLane&&(M.retryLane=v,os(i,v),Nr(d,i,v,-1))}return ip(),d=Uh(Error(t(421))),Bc(i,s,C,d)}return v.data==="$?"?(s.flags|=128,s.child=i.child,s=oE.bind(null,i),v._reactRetry=s,null):(i=M.treeContext,Gi=Is(v.nextSibling),Vi=s,cn=!0,Cr=null,i!==null&&(sr[or++]=rs,sr[or++]=ss,sr[or++]=wo,rs=i.id,ss=i.overflow,wo=s),s=Hh(s,d.children),s.flags|=4096,s)}function tv(i,s,u){i.lanes|=s;var d=i.alternate;d!==null&&(d.lanes|=s),vh(i.return,s,u)}function Vh(i,s,u,d,v){var M=i.memoizedState;M===null?i.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:d,tail:u,tailMode:v}:(M.isBackwards=s,M.rendering=null,M.renderingStartTime=0,M.last=d,M.tail=u,M.tailMode=v)}function nv(i,s,u){var d=s.pendingProps,v=d.revealOrder,M=d.tail;if(di(i,s,d.children,u),d=dn.current,(d&2)!==0)d=d&1|2,s.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=s.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&tv(i,u,s);else if(i.tag===19)tv(i,u,s);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===s)break e;for(;i.sibling===null;){if(i.return===null||i.return===s)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}d&=1}if(sn(dn,d),(s.mode&1)===0)s.memoizedState=null;else switch(v){case"forwards":for(u=s.child,v=null;u!==null;)i=u.alternate,i!==null&&Dc(i)===null&&(v=u),u=u.sibling;u=v,u===null?(v=s.child,s.child=null):(v=u.sibling,u.sibling=null),Vh(s,!1,v,u,M);break;case"backwards":for(u=null,v=s.child,s.child=null;v!==null;){if(i=v.alternate,i!==null&&Dc(i)===null){s.child=v;break}i=v.sibling,v.sibling=u,u=v,v=i}Vh(s,!0,u,null,M);break;case"together":Vh(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function Hc(i,s){(s.mode&1)===0&&i!==null&&(i.alternate=null,s.alternate=null,s.flags|=2)}function ls(i,s,u){if(i!==null&&(s.dependencies=i.dependencies),bo|=s.lanes,(u&s.childLanes)===0)return null;if(i!==null&&s.child!==i.child)throw Error(t(153));if(s.child!==null){for(i=s.child,u=js(i,i.pendingProps),s.child=u,u.return=s;i.sibling!==null;)i=i.sibling,u=u.sibling=js(i,i.pendingProps),u.return=s;u.sibling=null}return s.child}function q1(i,s,u){switch(s.tag){case 3:Q0(s),Ea();break;case 5:g0(s);break;case 1:Ti(s.type)&&Ec(s);break;case 4:Sh(s,s.stateNode.containerInfo);break;case 10:var d=s.type._context,v=s.memoizedProps.value;sn(bc,d._currentValue),d._currentValue=v;break;case 13:if(d=s.memoizedState,d!==null)return d.dehydrated!==null?(sn(dn,dn.current&1),s.flags|=128,null):(u&s.child.childLanes)!==0?ev(i,s,u):(sn(dn,dn.current&1),i=ls(i,s,u),i!==null?i.sibling:null);sn(dn,dn.current&1);break;case 19:if(d=(u&s.childLanes)!==0,(i.flags&128)!==0){if(d)return nv(i,s,u);s.flags|=128}if(v=s.memoizedState,v!==null&&(v.rendering=null,v.tail=null,v.lastEffect=null),sn(dn,dn.current),d)break;return null;case 22:case 23:return s.lanes=0,$0(i,s,u)}return ls(i,s,u)}var iv,Gh,rv,sv;iv=function(i,s){for(var u=s.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===s)break;for(;u.sibling===null;){if(u.return===null||u.return===s)return;u=u.return}u.sibling.return=u.return,u=u.sibling}},Gh=function(){},rv=function(i,s,u,d){var v=i.memoizedProps;if(v!==d){i=s.stateNode,Co(Hr.current);var M=null;switch(u){case"input":v=j(i,v),d=j(i,d),M=[];break;case"select":v=I({},v,{value:void 0}),d=I({},d,{value:void 0}),M=[];break;case"textarea":v=L(i,v),d=L(i,d),M=[];break;default:typeof v.onClick!="function"&&typeof d.onClick=="function"&&(i.onclick=yc)}ft(u,d);var C;u=null;for(fe in v)if(!d.hasOwnProperty(fe)&&v.hasOwnProperty(fe)&&v[fe]!=null)if(fe==="style"){var B=v[fe];for(C in B)B.hasOwnProperty(C)&&(u||(u={}),u[C]="")}else fe!=="dangerouslySetInnerHTML"&&fe!=="children"&&fe!=="suppressContentEditableWarning"&&fe!=="suppressHydrationWarning"&&fe!=="autoFocus"&&(r.hasOwnProperty(fe)?M||(M=[]):(M=M||[]).push(fe,null));for(fe in d){var W=d[fe];if(B=v!=null?v[fe]:void 0,d.hasOwnProperty(fe)&&W!==B&&(W!=null||B!=null))if(fe==="style")if(B){for(C in B)!B.hasOwnProperty(C)||W&&W.hasOwnProperty(C)||(u||(u={}),u[C]="");for(C in W)W.hasOwnProperty(C)&&B[C]!==W[C]&&(u||(u={}),u[C]=W[C])}else u||(M||(M=[]),M.push(fe,u)),u=W;else fe==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,B=B?B.__html:void 0,W!=null&&B!==W&&(M=M||[]).push(fe,W)):fe==="children"?typeof W!="string"&&typeof W!="number"||(M=M||[]).push(fe,""+W):fe!=="suppressContentEditableWarning"&&fe!=="suppressHydrationWarning"&&(r.hasOwnProperty(fe)?(W!=null&&fe==="onScroll"&&ln("scroll",i),M||B===W||(M=[])):(M=M||[]).push(fe,W))}u&&(M=M||[]).push("style",u);var fe=M;(s.updateQueue=fe)&&(s.flags|=4)}},sv=function(i,s,u,d){u!==d&&(s.flags|=4)};function nu(i,s){if(!cn)switch(i.tailMode){case"hidden":s=i.tail;for(var u=null;s!==null;)s.alternate!==null&&(u=s),s=s.sibling;u===null?i.tail=null:u.sibling=null;break;case"collapsed":u=i.tail;for(var d=null;u!==null;)u.alternate!==null&&(d=u),u=u.sibling;d===null?s||i.tail===null?i.tail=null:i.tail.sibling=null:d.sibling=null}}function ti(i){var s=i.alternate!==null&&i.alternate.child===i.child,u=0,d=0;if(s)for(var v=i.child;v!==null;)u|=v.lanes|v.childLanes,d|=v.subtreeFlags&14680064,d|=v.flags&14680064,v.return=i,v=v.sibling;else for(v=i.child;v!==null;)u|=v.lanes|v.childLanes,d|=v.subtreeFlags,d|=v.flags,v.return=i,v=v.sibling;return i.subtreeFlags|=d,i.childLanes=u,s}function $1(i,s,u){var d=s.pendingProps;switch(fh(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ti(s),null;case 1:return Ti(s.type)&&Mc(),ti(s),null;case 3:return d=s.stateNode,Ca(),un(wi),un(Jn),wh(),d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null),(i===null||i.child===null)&&(Cc(s)?s.flags|=4:i===null||i.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,Cr!==null&&(ep(Cr),Cr=null))),Gh(i,s),ti(s),null;case 5:Mh(s);var v=Co(Zl.current);if(u=s.type,i!==null&&s.stateNode!=null)rv(i,s,u,d,v),i.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!d){if(s.stateNode===null)throw Error(t(166));return ti(s),null}if(i=Co(Hr.current),Cc(s)){d=s.stateNode,u=s.type;var M=s.memoizedProps;switch(d[Br]=s,d[Xl]=M,i=(s.mode&1)!==0,u){case"dialog":ln("cancel",d),ln("close",d);break;case"iframe":case"object":case"embed":ln("load",d);break;case"video":case"audio":for(v=0;v<Gl.length;v++)ln(Gl[v],d);break;case"source":ln("error",d);break;case"img":case"image":case"link":ln("error",d),ln("load",d);break;case"details":ln("toggle",d);break;case"input":Dt(d,M),ln("invalid",d);break;case"select":d._wrapperState={wasMultiple:!!M.multiple},ln("invalid",d);break;case"textarea":ne(d,M),ln("invalid",d)}ft(u,M),v=null;for(var C in M)if(M.hasOwnProperty(C)){var B=M[C];C==="children"?typeof B=="string"?d.textContent!==B&&(M.suppressHydrationWarning!==!0&&xc(d.textContent,B,i),v=["children",B]):typeof B=="number"&&d.textContent!==""+B&&(M.suppressHydrationWarning!==!0&&xc(d.textContent,B,i),v=["children",""+B]):r.hasOwnProperty(C)&&B!=null&&C==="onScroll"&&ln("scroll",d)}switch(u){case"input":_t(d),je(d,M,!0);break;case"textarea":_t(d),_e(d);break;case"select":case"option":break;default:typeof M.onClick=="function"&&(d.onclick=yc)}d=v,s.updateQueue=d,d!==null&&(s.flags|=4)}else{C=v.nodeType===9?v:v.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=pe(u)),i==="http://www.w3.org/1999/xhtml"?u==="script"?(i=C.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof d.is=="string"?i=C.createElement(u,{is:d.is}):(i=C.createElement(u),u==="select"&&(C=i,d.multiple?C.multiple=!0:d.size&&(C.size=d.size))):i=C.createElementNS(i,u),i[Br]=s,i[Xl]=d,iv(i,s,!1,!1),s.stateNode=i;e:{switch(C=lt(u,d),u){case"dialog":ln("cancel",i),ln("close",i),v=d;break;case"iframe":case"object":case"embed":ln("load",i),v=d;break;case"video":case"audio":for(v=0;v<Gl.length;v++)ln(Gl[v],i);v=d;break;case"source":ln("error",i),v=d;break;case"img":case"image":case"link":ln("error",i),ln("load",i),v=d;break;case"details":ln("toggle",i),v=d;break;case"input":Dt(i,d),v=j(i,d),ln("invalid",i);break;case"option":v=d;break;case"select":i._wrapperState={wasMultiple:!!d.multiple},v=I({},d,{value:void 0}),ln("invalid",i);break;case"textarea":ne(i,d),v=L(i,d),ln("invalid",i);break;default:v=d}ft(u,v),B=v;for(M in B)if(B.hasOwnProperty(M)){var W=B[M];M==="style"?tt(i,W):M==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,W!=null&&Fe(i,W)):M==="children"?typeof W=="string"?(u!=="textarea"||W!=="")&&ut(i,W):typeof W=="number"&&ut(i,""+W):M!=="suppressContentEditableWarning"&&M!=="suppressHydrationWarning"&&M!=="autoFocus"&&(r.hasOwnProperty(M)?W!=null&&M==="onScroll"&&ln("scroll",i):W!=null&&R(i,M,W,C))}switch(u){case"input":_t(i),je(i,d,!1);break;case"textarea":_t(i),_e(i);break;case"option":d.value!=null&&i.setAttribute("value",""+Se(d.value));break;case"select":i.multiple=!!d.multiple,M=d.value,M!=null?O(i,!!d.multiple,M,!1):d.defaultValue!=null&&O(i,!!d.multiple,d.defaultValue,!0);break;default:typeof v.onClick=="function"&&(i.onclick=yc)}switch(u){case"button":case"input":case"select":case"textarea":d=!!d.autoFocus;break e;case"img":d=!0;break e;default:d=!1}}d&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return ti(s),null;case 6:if(i&&s.stateNode!=null)sv(i,s,i.memoizedProps,d);else{if(typeof d!="string"&&s.stateNode===null)throw Error(t(166));if(u=Co(Zl.current),Co(Hr.current),Cc(s)){if(d=s.stateNode,u=s.memoizedProps,d[Br]=s,(M=d.nodeValue!==u)&&(i=Vi,i!==null))switch(i.tag){case 3:xc(d.nodeValue,u,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&xc(d.nodeValue,u,(i.mode&1)!==0)}M&&(s.flags|=4)}else d=(u.nodeType===9?u:u.ownerDocument).createTextNode(d),d[Br]=s,s.stateNode=d}return ti(s),null;case 13:if(un(dn),d=s.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(cn&&Gi!==null&&(s.mode&1)!==0&&(s.flags&128)===0)l0(),Ea(),s.flags|=98560,M=!1;else if(M=Cc(s),d!==null&&d.dehydrated!==null){if(i===null){if(!M)throw Error(t(318));if(M=s.memoizedState,M=M!==null?M.dehydrated:null,!M)throw Error(t(317));M[Br]=s}else Ea(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;ti(s),M=!1}else Cr!==null&&(ep(Cr),Cr=null),M=!0;if(!M)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=u,s):(d=d!==null,d!==(i!==null&&i.memoizedState!==null)&&d&&(s.child.flags|=8192,(s.mode&1)!==0&&(i===null||(dn.current&1)!==0?Ln===0&&(Ln=3):ip())),s.updateQueue!==null&&(s.flags|=4),ti(s),null);case 4:return Ca(),Gh(i,s),i===null&&Wl(s.stateNode.containerInfo),ti(s),null;case 10:return _h(s.type._context),ti(s),null;case 17:return Ti(s.type)&&Mc(),ti(s),null;case 19:if(un(dn),M=s.memoizedState,M===null)return ti(s),null;if(d=(s.flags&128)!==0,C=M.rendering,C===null)if(d)nu(M,!1);else{if(Ln!==0||i!==null&&(i.flags&128)!==0)for(i=s.child;i!==null;){if(C=Dc(i),C!==null){for(s.flags|=128,nu(M,!1),d=C.updateQueue,d!==null&&(s.updateQueue=d,s.flags|=4),s.subtreeFlags=0,d=u,u=s.child;u!==null;)M=u,i=d,M.flags&=14680066,C=M.alternate,C===null?(M.childLanes=0,M.lanes=i,M.child=null,M.subtreeFlags=0,M.memoizedProps=null,M.memoizedState=null,M.updateQueue=null,M.dependencies=null,M.stateNode=null):(M.childLanes=C.childLanes,M.lanes=C.lanes,M.child=C.child,M.subtreeFlags=0,M.deletions=null,M.memoizedProps=C.memoizedProps,M.memoizedState=C.memoizedState,M.updateQueue=C.updateQueue,M.type=C.type,i=C.dependencies,M.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),u=u.sibling;return sn(dn,dn.current&1|2),s.child}i=i.sibling}M.tail!==null&&ye()>Na&&(s.flags|=128,d=!0,nu(M,!1),s.lanes=4194304)}else{if(!d)if(i=Dc(C),i!==null){if(s.flags|=128,d=!0,u=i.updateQueue,u!==null&&(s.updateQueue=u,s.flags|=4),nu(M,!0),M.tail===null&&M.tailMode==="hidden"&&!C.alternate&&!cn)return ti(s),null}else 2*ye()-M.renderingStartTime>Na&&u!==1073741824&&(s.flags|=128,d=!0,nu(M,!1),s.lanes=4194304);M.isBackwards?(C.sibling=s.child,s.child=C):(u=M.last,u!==null?u.sibling=C:s.child=C,M.last=C)}return M.tail!==null?(s=M.tail,M.rendering=s,M.tail=s.sibling,M.renderingStartTime=ye(),s.sibling=null,u=dn.current,sn(dn,d?u&1|2:u&1),s):(ti(s),null);case 22:case 23:return np(),d=s.memoizedState!==null,i!==null&&i.memoizedState!==null!==d&&(s.flags|=8192),d&&(s.mode&1)!==0?(Wi&1073741824)!==0&&(ti(s),s.subtreeFlags&6&&(s.flags|=8192)):ti(s),null;case 24:return null;case 25:return null}throw Error(t(156,s.tag))}function K1(i,s){switch(fh(s),s.tag){case 1:return Ti(s.type)&&Mc(),i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 3:return Ca(),un(wi),un(Jn),wh(),i=s.flags,(i&65536)!==0&&(i&128)===0?(s.flags=i&-65537|128,s):null;case 5:return Mh(s),null;case 13:if(un(dn),i=s.memoizedState,i!==null&&i.dehydrated!==null){if(s.alternate===null)throw Error(t(340));Ea()}return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 19:return un(dn),null;case 4:return Ca(),null;case 10:return _h(s.type._context),null;case 22:case 23:return np(),null;case 24:return null;default:return null}}var Vc=!1,ni=!1,Z1=typeof WeakSet=="function"?WeakSet:Set,Ke=null;function ba(i,s){var u=i.ref;if(u!==null)if(typeof u=="function")try{u(null)}catch(d){_n(i,s,d)}else u.current=null}function Wh(i,s,u){try{u()}catch(d){_n(i,s,d)}}var ov=!1;function Q1(i,s){if(nh=lc,i=k_(),qd(i)){if("selectionStart"in i)var u={start:i.selectionStart,end:i.selectionEnd};else e:{u=(u=i.ownerDocument)&&u.defaultView||window;var d=u.getSelection&&u.getSelection();if(d&&d.rangeCount!==0){u=d.anchorNode;var v=d.anchorOffset,M=d.focusNode;d=d.focusOffset;try{u.nodeType,M.nodeType}catch{u=null;break e}var C=0,B=-1,W=-1,fe=0,Te=0,Ae=i,Me=null;t:for(;;){for(var We;Ae!==u||v!==0&&Ae.nodeType!==3||(B=C+v),Ae!==M||d!==0&&Ae.nodeType!==3||(W=C+d),Ae.nodeType===3&&(C+=Ae.nodeValue.length),(We=Ae.firstChild)!==null;)Me=Ae,Ae=We;for(;;){if(Ae===i)break t;if(Me===u&&++fe===v&&(B=C),Me===M&&++Te===d&&(W=C),(We=Ae.nextSibling)!==null)break;Ae=Me,Me=Ae.parentNode}Ae=We}u=B===-1||W===-1?null:{start:B,end:W}}else u=null}u=u||{start:0,end:0}}else u=null;for(ih={focusedElem:i,selectionRange:u},lc=!1,Ke=s;Ke!==null;)if(s=Ke,i=s.child,(s.subtreeFlags&1028)!==0&&i!==null)i.return=s,Ke=i;else for(;Ke!==null;){s=Ke;try{var et=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(et!==null){var it=et.memoizedProps,Sn=et.memoizedState,te=s.stateNode,q=te.getSnapshotBeforeUpdate(s.elementType===s.type?it:Rr(s.type,it),Sn);te.__reactInternalSnapshotBeforeUpdate=q}break;case 3:var ae=s.stateNode.containerInfo;ae.nodeType===1?ae.textContent="":ae.nodeType===9&&ae.documentElement&&ae.removeChild(ae.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ne){_n(s,s.return,Ne)}if(i=s.sibling,i!==null){i.return=s.return,Ke=i;break}Ke=s.return}return et=ov,ov=!1,et}function iu(i,s,u){var d=s.updateQueue;if(d=d!==null?d.lastEffect:null,d!==null){var v=d=d.next;do{if((v.tag&i)===i){var M=v.destroy;v.destroy=void 0,M!==void 0&&Wh(s,u,M)}v=v.next}while(v!==d)}}function Gc(i,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var u=s=s.next;do{if((u.tag&i)===i){var d=u.create;u.destroy=d()}u=u.next}while(u!==s)}}function jh(i){var s=i.ref;if(s!==null){var u=i.stateNode;switch(i.tag){case 5:i=u;break;default:i=u}typeof s=="function"?s(i):s.current=i}}function av(i){var s=i.alternate;s!==null&&(i.alternate=null,av(s)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(s=i.stateNode,s!==null&&(delete s[Br],delete s[Xl],delete s[ah],delete s[I1],delete s[U1])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function lv(i){return i.tag===5||i.tag===3||i.tag===4}function uv(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||lv(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function Xh(i,s,u){var d=i.tag;if(d===5||d===6)i=i.stateNode,s?u.nodeType===8?u.parentNode.insertBefore(i,s):u.insertBefore(i,s):(u.nodeType===8?(s=u.parentNode,s.insertBefore(i,u)):(s=u,s.appendChild(i)),u=u._reactRootContainer,u!=null||s.onclick!==null||(s.onclick=yc));else if(d!==4&&(i=i.child,i!==null))for(Xh(i,s,u),i=i.sibling;i!==null;)Xh(i,s,u),i=i.sibling}function Yh(i,s,u){var d=i.tag;if(d===5||d===6)i=i.stateNode,s?u.insertBefore(i,s):u.appendChild(i);else if(d!==4&&(i=i.child,i!==null))for(Yh(i,s,u),i=i.sibling;i!==null;)Yh(i,s,u),i=i.sibling}var Yn=null,br=!1;function Bs(i,s,u){for(u=u.child;u!==null;)cv(i,s,u),u=u.sibling}function cv(i,s,u){if(Ct&&typeof Ct.onCommitFiberUnmount=="function")try{Ct.onCommitFiberUnmount(Ft,u)}catch{}switch(u.tag){case 5:ni||ba(u,s);case 6:var d=Yn,v=br;Yn=null,Bs(i,s,u),Yn=d,br=v,Yn!==null&&(br?(i=Yn,u=u.stateNode,i.nodeType===8?i.parentNode.removeChild(u):i.removeChild(u)):Yn.removeChild(u.stateNode));break;case 18:Yn!==null&&(br?(i=Yn,u=u.stateNode,i.nodeType===8?oh(i.parentNode,u):i.nodeType===1&&oh(i,u),Ul(i)):oh(Yn,u.stateNode));break;case 4:d=Yn,v=br,Yn=u.stateNode.containerInfo,br=!0,Bs(i,s,u),Yn=d,br=v;break;case 0:case 11:case 14:case 15:if(!ni&&(d=u.updateQueue,d!==null&&(d=d.lastEffect,d!==null))){v=d=d.next;do{var M=v,C=M.destroy;M=M.tag,C!==void 0&&((M&2)!==0||(M&4)!==0)&&Wh(u,s,C),v=v.next}while(v!==d)}Bs(i,s,u);break;case 1:if(!ni&&(ba(u,s),d=u.stateNode,typeof d.componentWillUnmount=="function"))try{d.props=u.memoizedProps,d.state=u.memoizedState,d.componentWillUnmount()}catch(B){_n(u,s,B)}Bs(i,s,u);break;case 21:Bs(i,s,u);break;case 22:u.mode&1?(ni=(d=ni)||u.memoizedState!==null,Bs(i,s,u),ni=d):Bs(i,s,u);break;default:Bs(i,s,u)}}function fv(i){var s=i.updateQueue;if(s!==null){i.updateQueue=null;var u=i.stateNode;u===null&&(u=i.stateNode=new Z1),s.forEach(function(d){var v=aE.bind(null,i,d);u.has(d)||(u.add(d),d.then(v,v))})}}function Pr(i,s){var u=s.deletions;if(u!==null)for(var d=0;d<u.length;d++){var v=u[d];try{var M=i,C=s,B=C;e:for(;B!==null;){switch(B.tag){case 5:Yn=B.stateNode,br=!1;break e;case 3:Yn=B.stateNode.containerInfo,br=!0;break e;case 4:Yn=B.stateNode.containerInfo,br=!0;break e}B=B.return}if(Yn===null)throw Error(t(160));cv(M,C,v),Yn=null,br=!1;var W=v.alternate;W!==null&&(W.return=null),v.return=null}catch(fe){_n(v,s,fe)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)dv(s,i),s=s.sibling}function dv(i,s){var u=i.alternate,d=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(Pr(s,i),Gr(i),d&4){try{iu(3,i,i.return),Gc(3,i)}catch(it){_n(i,i.return,it)}try{iu(5,i,i.return)}catch(it){_n(i,i.return,it)}}break;case 1:Pr(s,i),Gr(i),d&512&&u!==null&&ba(u,u.return);break;case 5:if(Pr(s,i),Gr(i),d&512&&u!==null&&ba(u,u.return),i.flags&32){var v=i.stateNode;try{ut(v,"")}catch(it){_n(i,i.return,it)}}if(d&4&&(v=i.stateNode,v!=null)){var M=i.memoizedProps,C=u!==null?u.memoizedProps:M,B=i.type,W=i.updateQueue;if(i.updateQueue=null,W!==null)try{B==="input"&&M.type==="radio"&&M.name!=null&&Qe(v,M),lt(B,C);var fe=lt(B,M);for(C=0;C<W.length;C+=2){var Te=W[C],Ae=W[C+1];Te==="style"?tt(v,Ae):Te==="dangerouslySetInnerHTML"?Fe(v,Ae):Te==="children"?ut(v,Ae):R(v,Te,Ae,fe)}switch(B){case"input":Z(v,M);break;case"textarea":xe(v,M);break;case"select":var Me=v._wrapperState.wasMultiple;v._wrapperState.wasMultiple=!!M.multiple;var We=M.value;We!=null?O(v,!!M.multiple,We,!1):Me!==!!M.multiple&&(M.defaultValue!=null?O(v,!!M.multiple,M.defaultValue,!0):O(v,!!M.multiple,M.multiple?[]:"",!1))}v[Xl]=M}catch(it){_n(i,i.return,it)}}break;case 6:if(Pr(s,i),Gr(i),d&4){if(i.stateNode===null)throw Error(t(162));v=i.stateNode,M=i.memoizedProps;try{v.nodeValue=M}catch(it){_n(i,i.return,it)}}break;case 3:if(Pr(s,i),Gr(i),d&4&&u!==null&&u.memoizedState.isDehydrated)try{Ul(s.containerInfo)}catch(it){_n(i,i.return,it)}break;case 4:Pr(s,i),Gr(i);break;case 13:Pr(s,i),Gr(i),v=i.child,v.flags&8192&&(M=v.memoizedState!==null,v.stateNode.isHidden=M,!M||v.alternate!==null&&v.alternate.memoizedState!==null||(Kh=ye())),d&4&&fv(i);break;case 22:if(Te=u!==null&&u.memoizedState!==null,i.mode&1?(ni=(fe=ni)||Te,Pr(s,i),ni=fe):Pr(s,i),Gr(i),d&8192){if(fe=i.memoizedState!==null,(i.stateNode.isHidden=fe)&&!Te&&(i.mode&1)!==0)for(Ke=i,Te=i.child;Te!==null;){for(Ae=Ke=Te;Ke!==null;){switch(Me=Ke,We=Me.child,Me.tag){case 0:case 11:case 14:case 15:iu(4,Me,Me.return);break;case 1:ba(Me,Me.return);var et=Me.stateNode;if(typeof et.componentWillUnmount=="function"){d=Me,u=Me.return;try{s=d,et.props=s.memoizedProps,et.state=s.memoizedState,et.componentWillUnmount()}catch(it){_n(d,u,it)}}break;case 5:ba(Me,Me.return);break;case 22:if(Me.memoizedState!==null){mv(Ae);continue}}We!==null?(We.return=Me,Ke=We):mv(Ae)}Te=Te.sibling}e:for(Te=null,Ae=i;;){if(Ae.tag===5){if(Te===null){Te=Ae;try{v=Ae.stateNode,fe?(M=v.style,typeof M.setProperty=="function"?M.setProperty("display","none","important"):M.display="none"):(B=Ae.stateNode,W=Ae.memoizedProps.style,C=W!=null&&W.hasOwnProperty("display")?W.display:null,B.style.display=st("display",C))}catch(it){_n(i,i.return,it)}}}else if(Ae.tag===6){if(Te===null)try{Ae.stateNode.nodeValue=fe?"":Ae.memoizedProps}catch(it){_n(i,i.return,it)}}else if((Ae.tag!==22&&Ae.tag!==23||Ae.memoizedState===null||Ae===i)&&Ae.child!==null){Ae.child.return=Ae,Ae=Ae.child;continue}if(Ae===i)break e;for(;Ae.sibling===null;){if(Ae.return===null||Ae.return===i)break e;Te===Ae&&(Te=null),Ae=Ae.return}Te===Ae&&(Te=null),Ae.sibling.return=Ae.return,Ae=Ae.sibling}}break;case 19:Pr(s,i),Gr(i),d&4&&fv(i);break;case 21:break;default:Pr(s,i),Gr(i)}}function Gr(i){var s=i.flags;if(s&2){try{e:{for(var u=i.return;u!==null;){if(lv(u)){var d=u;break e}u=u.return}throw Error(t(160))}switch(d.tag){case 5:var v=d.stateNode;d.flags&32&&(ut(v,""),d.flags&=-33);var M=uv(i);Yh(i,M,v);break;case 3:case 4:var C=d.stateNode.containerInfo,B=uv(i);Xh(i,B,C);break;default:throw Error(t(161))}}catch(W){_n(i,i.return,W)}i.flags&=-3}s&4096&&(i.flags&=-4097)}function J1(i,s,u){Ke=i,hv(i)}function hv(i,s,u){for(var d=(i.mode&1)!==0;Ke!==null;){var v=Ke,M=v.child;if(v.tag===22&&d){var C=v.memoizedState!==null||Vc;if(!C){var B=v.alternate,W=B!==null&&B.memoizedState!==null||ni;B=Vc;var fe=ni;if(Vc=C,(ni=W)&&!fe)for(Ke=v;Ke!==null;)C=Ke,W=C.child,C.tag===22&&C.memoizedState!==null?gv(v):W!==null?(W.return=C,Ke=W):gv(v);for(;M!==null;)Ke=M,hv(M),M=M.sibling;Ke=v,Vc=B,ni=fe}pv(i)}else(v.subtreeFlags&8772)!==0&&M!==null?(M.return=v,Ke=M):pv(i)}}function pv(i){for(;Ke!==null;){var s=Ke;if((s.flags&8772)!==0){var u=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:ni||Gc(5,s);break;case 1:var d=s.stateNode;if(s.flags&4&&!ni)if(u===null)d.componentDidMount();else{var v=s.elementType===s.type?u.memoizedProps:Rr(s.type,u.memoizedProps);d.componentDidUpdate(v,u.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var M=s.updateQueue;M!==null&&m0(s,M,d);break;case 3:var C=s.updateQueue;if(C!==null){if(u=null,s.child!==null)switch(s.child.tag){case 5:u=s.child.stateNode;break;case 1:u=s.child.stateNode}m0(s,C,u)}break;case 5:var B=s.stateNode;if(u===null&&s.flags&4){u=B;var W=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":W.autoFocus&&u.focus();break;case"img":W.src&&(u.src=W.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var fe=s.alternate;if(fe!==null){var Te=fe.memoizedState;if(Te!==null){var Ae=Te.dehydrated;Ae!==null&&Ul(Ae)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}ni||s.flags&512&&jh(s)}catch(Me){_n(s,s.return,Me)}}if(s===i){Ke=null;break}if(u=s.sibling,u!==null){u.return=s.return,Ke=u;break}Ke=s.return}}function mv(i){for(;Ke!==null;){var s=Ke;if(s===i){Ke=null;break}var u=s.sibling;if(u!==null){u.return=s.return,Ke=u;break}Ke=s.return}}function gv(i){for(;Ke!==null;){var s=Ke;try{switch(s.tag){case 0:case 11:case 15:var u=s.return;try{Gc(4,s)}catch(W){_n(s,u,W)}break;case 1:var d=s.stateNode;if(typeof d.componentDidMount=="function"){var v=s.return;try{d.componentDidMount()}catch(W){_n(s,v,W)}}var M=s.return;try{jh(s)}catch(W){_n(s,M,W)}break;case 5:var C=s.return;try{jh(s)}catch(W){_n(s,C,W)}}}catch(W){_n(s,s.return,W)}if(s===i){Ke=null;break}var B=s.sibling;if(B!==null){B.return=s.return,Ke=B;break}Ke=s.return}}var eE=Math.ceil,Wc=T.ReactCurrentDispatcher,qh=T.ReactCurrentOwner,ur=T.ReactCurrentBatchConfig,Bt=0,zn=null,An=null,qn=0,Wi=0,Pa=Us(0),Ln=0,ru=null,bo=0,jc=0,$h=0,su=null,Ci=null,Kh=0,Na=1/0,us=null,Xc=!1,Zh=null,Hs=null,Yc=!1,Vs=null,qc=0,ou=0,Qh=null,$c=-1,Kc=0;function hi(){return(Bt&6)!==0?ye():$c!==-1?$c:$c=ye()}function Gs(i){return(i.mode&1)===0?1:(Bt&2)!==0&&qn!==0?qn&-qn:O1.transition!==null?(Kc===0&&(Kc=fi()),Kc):(i=$t,i!==0||(i=window.event,i=i===void 0?16:v_(i.type)),i)}function Nr(i,s,u,d){if(50<ou)throw ou=0,Qh=null,Error(t(185));Ei(i,u,d),((Bt&2)===0||i!==zn)&&(i===zn&&((Bt&2)===0&&(jc|=u),Ln===4&&Ws(i,qn)),Ri(i,d),u===1&&Bt===0&&(s.mode&1)===0&&(Na=ye()+500,wc&&Os()))}function Ri(i,s){var u=i.callbackNode;ir(i,s);var d=zr(i,i===zn?qn:0);if(d===0)u!==null&&re(u),i.callbackNode=null,i.callbackPriority=0;else if(s=d&-d,i.callbackPriority!==s){if(u!=null&&re(u),s===1)i.tag===0?F1(vv.bind(null,i)):i0(vv.bind(null,i)),L1(function(){(Bt&6)===0&&Os()}),u=null;else{switch(c_(d)){case 1:u=Ge;break;case 4:u=gt;break;case 16:u=vt;break;case 536870912:u=St;break;default:u=vt}u=Av(u,_v.bind(null,i))}i.callbackPriority=s,i.callbackNode=u}}function _v(i,s){if($c=-1,Kc=0,(Bt&6)!==0)throw Error(t(327));var u=i.callbackNode;if(La()&&i.callbackNode!==u)return null;var d=zr(i,i===zn?qn:0);if(d===0)return null;if((d&30)!==0||(d&i.expiredLanes)!==0||s)s=Zc(i,d);else{s=d;var v=Bt;Bt|=2;var M=yv();(zn!==i||qn!==s)&&(us=null,Na=ye()+500,No(i,s));do try{iE();break}catch(B){xv(i,B)}while(!0);gh(),Wc.current=M,Bt=v,An!==null?s=0:(zn=null,qn=0,s=Ln)}if(s!==0){if(s===2&&(v=ts(i),v!==0&&(d=v,s=Jh(i,v))),s===1)throw u=ru,No(i,0),Ws(i,d),Ri(i,ye()),u;if(s===6)Ws(i,d);else{if(v=i.current.alternate,(d&30)===0&&!tE(v)&&(s=Zc(i,d),s===2&&(M=ts(i),M!==0&&(d=M,s=Jh(i,M))),s===1))throw u=ru,No(i,0),Ws(i,d),Ri(i,ye()),u;switch(i.finishedWork=v,i.finishedLanes=d,s){case 0:case 1:throw Error(t(345));case 2:Lo(i,Ci,us);break;case 3:if(Ws(i,d),(d&130023424)===d&&(s=Kh+500-ye(),10<s)){if(zr(i,0)!==0)break;if(v=i.suspendedLanes,(v&d)!==d){hi(),i.pingedLanes|=i.suspendedLanes&v;break}i.timeoutHandle=sh(Lo.bind(null,i,Ci,us),s);break}Lo(i,Ci,us);break;case 4:if(Ws(i,d),(d&4194240)===d)break;for(s=i.eventTimes,v=-1;0<d;){var C=31-Tt(d);M=1<<C,C=s[C],C>v&&(v=C),d&=~M}if(d=v,d=ye()-d,d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3e3>d?3e3:4320>d?4320:1960*eE(d/1960))-d,10<d){i.timeoutHandle=sh(Lo.bind(null,i,Ci,us),d);break}Lo(i,Ci,us);break;case 5:Lo(i,Ci,us);break;default:throw Error(t(329))}}}return Ri(i,ye()),i.callbackNode===u?_v.bind(null,i):null}function Jh(i,s){var u=su;return i.current.memoizedState.isDehydrated&&(No(i,s).flags|=256),i=Zc(i,s),i!==2&&(s=Ci,Ci=u,s!==null&&ep(s)),i}function ep(i){Ci===null?Ci=i:Ci.push.apply(Ci,i)}function tE(i){for(var s=i;;){if(s.flags&16384){var u=s.updateQueue;if(u!==null&&(u=u.stores,u!==null))for(var d=0;d<u.length;d++){var v=u[d],M=v.getSnapshot;v=v.value;try{if(!Ar(M(),v))return!1}catch{return!1}}}if(u=s.child,s.subtreeFlags&16384&&u!==null)u.return=s,s=u;else{if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Ws(i,s){for(s&=~$h,s&=~jc,i.suspendedLanes|=s,i.pingedLanes&=~s,i=i.expirationTimes;0<s;){var u=31-Tt(s),d=1<<u;i[u]=-1,s&=~d}}function vv(i){if((Bt&6)!==0)throw Error(t(327));La();var s=zr(i,0);if((s&1)===0)return Ri(i,ye()),null;var u=Zc(i,s);if(i.tag!==0&&u===2){var d=ts(i);d!==0&&(s=d,u=Jh(i,d))}if(u===1)throw u=ru,No(i,0),Ws(i,s),Ri(i,ye()),u;if(u===6)throw Error(t(345));return i.finishedWork=i.current.alternate,i.finishedLanes=s,Lo(i,Ci,us),Ri(i,ye()),null}function tp(i,s){var u=Bt;Bt|=1;try{return i(s)}finally{Bt=u,Bt===0&&(Na=ye()+500,wc&&Os())}}function Po(i){Vs!==null&&Vs.tag===0&&(Bt&6)===0&&La();var s=Bt;Bt|=1;var u=ur.transition,d=$t;try{if(ur.transition=null,$t=1,i)return i()}finally{$t=d,ur.transition=u,Bt=s,(Bt&6)===0&&Os()}}function np(){Wi=Pa.current,un(Pa)}function No(i,s){i.finishedWork=null,i.finishedLanes=0;var u=i.timeoutHandle;if(u!==-1&&(i.timeoutHandle=-1,N1(u)),An!==null)for(u=An.return;u!==null;){var d=u;switch(fh(d),d.tag){case 1:d=d.type.childContextTypes,d!=null&&Mc();break;case 3:Ca(),un(wi),un(Jn),wh();break;case 5:Mh(d);break;case 4:Ca();break;case 13:un(dn);break;case 19:un(dn);break;case 10:_h(d.type._context);break;case 22:case 23:np()}u=u.return}if(zn=i,An=i=js(i.current,null),qn=Wi=s,Ln=0,ru=null,$h=jc=bo=0,Ci=su=null,Ao!==null){for(s=0;s<Ao.length;s++)if(u=Ao[s],d=u.interleaved,d!==null){u.interleaved=null;var v=d.next,M=u.pending;if(M!==null){var C=M.next;M.next=v,d.next=C}u.pending=d}Ao=null}return i}function xv(i,s){do{var u=An;try{if(gh(),Ic.current=kc,Uc){for(var d=hn.memoizedState;d!==null;){var v=d.queue;v!==null&&(v.pending=null),d=d.next}Uc=!1}if(Ro=0,kn=Nn=hn=null,Ql=!1,Jl=0,qh.current=null,u===null||u.return===null){Ln=1,ru=s,An=null;break}e:{var M=i,C=u.return,B=u,W=s;if(s=qn,B.flags|=32768,W!==null&&typeof W=="object"&&typeof W.then=="function"){var fe=W,Te=B,Ae=Te.tag;if((Te.mode&1)===0&&(Ae===0||Ae===11||Ae===15)){var Me=Te.alternate;Me?(Te.updateQueue=Me.updateQueue,Te.memoizedState=Me.memoizedState,Te.lanes=Me.lanes):(Te.updateQueue=null,Te.memoizedState=null)}var We=W0(C);if(We!==null){We.flags&=-257,j0(We,C,B,M,s),We.mode&1&&G0(M,fe,s),s=We,W=fe;var et=s.updateQueue;if(et===null){var it=new Set;it.add(W),s.updateQueue=it}else et.add(W);break e}else{if((s&1)===0){G0(M,fe,s),ip();break e}W=Error(t(426))}}else if(cn&&B.mode&1){var Sn=W0(C);if(Sn!==null){(Sn.flags&65536)===0&&(Sn.flags|=256),j0(Sn,C,B,M,s),ph(Ra(W,B));break e}}M=W=Ra(W,B),Ln!==4&&(Ln=2),su===null?su=[M]:su.push(M),M=C;do{switch(M.tag){case 3:M.flags|=65536,s&=-s,M.lanes|=s;var te=H0(M,W,s);p0(M,te);break e;case 1:B=W;var q=M.type,ae=M.stateNode;if((M.flags&128)===0&&(typeof q.getDerivedStateFromError=="function"||ae!==null&&typeof ae.componentDidCatch=="function"&&(Hs===null||!Hs.has(ae)))){M.flags|=65536,s&=-s,M.lanes|=s;var Ne=V0(M,B,s);p0(M,Ne);break e}}M=M.return}while(M!==null)}Mv(u)}catch(ot){s=ot,An===u&&u!==null&&(An=u=u.return);continue}break}while(!0)}function yv(){var i=Wc.current;return Wc.current=kc,i===null?kc:i}function ip(){(Ln===0||Ln===3||Ln===2)&&(Ln=4),zn===null||(bo&268435455)===0&&(jc&268435455)===0||Ws(zn,qn)}function Zc(i,s){var u=Bt;Bt|=2;var d=yv();(zn!==i||qn!==s)&&(us=null,No(i,s));do try{nE();break}catch(v){xv(i,v)}while(!0);if(gh(),Bt=u,Wc.current=d,An!==null)throw Error(t(261));return zn=null,qn=0,Ln}function nE(){for(;An!==null;)Sv(An)}function iE(){for(;An!==null&&!$();)Sv(An)}function Sv(i){var s=Tv(i.alternate,i,Wi);i.memoizedProps=i.pendingProps,s===null?Mv(i):An=s,qh.current=null}function Mv(i){var s=i;do{var u=s.alternate;if(i=s.return,(s.flags&32768)===0){if(u=$1(u,s,Wi),u!==null){An=u;return}}else{if(u=K1(u,s),u!==null){u.flags&=32767,An=u;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{Ln=6,An=null;return}}if(s=s.sibling,s!==null){An=s;return}An=s=i}while(s!==null);Ln===0&&(Ln=5)}function Lo(i,s,u){var d=$t,v=ur.transition;try{ur.transition=null,$t=1,rE(i,s,u,d)}finally{ur.transition=v,$t=d}return null}function rE(i,s,u,d){do La();while(Vs!==null);if((Bt&6)!==0)throw Error(t(327));u=i.finishedWork;var v=i.finishedLanes;if(u===null)return null;if(i.finishedWork=null,i.finishedLanes=0,u===i.current)throw Error(t(177));i.callbackNode=null,i.callbackPriority=0;var M=u.lanes|u.childLanes;if(sc(i,M),i===zn&&(An=zn=null,qn=0),(u.subtreeFlags&2064)===0&&(u.flags&2064)===0||Yc||(Yc=!0,Av(vt,function(){return La(),null})),M=(u.flags&15990)!==0,(u.subtreeFlags&15990)!==0||M){M=ur.transition,ur.transition=null;var C=$t;$t=1;var B=Bt;Bt|=4,qh.current=null,Q1(i,u),dv(u,i),w1(ih),lc=!!nh,ih=nh=null,i.current=u,J1(u),Re(),Bt=B,$t=C,ur.transition=M}else i.current=u;if(Yc&&(Yc=!1,Vs=i,qc=v),M=i.pendingLanes,M===0&&(Hs=null),an(u.stateNode),Ri(i,ye()),s!==null)for(d=i.onRecoverableError,u=0;u<s.length;u++)v=s[u],d(v.value,{componentStack:v.stack,digest:v.digest});if(Xc)throw Xc=!1,i=Zh,Zh=null,i;return(qc&1)!==0&&i.tag!==0&&La(),M=i.pendingLanes,(M&1)!==0?i===Qh?ou++:(ou=0,Qh=i):ou=0,Os(),null}function La(){if(Vs!==null){var i=c_(qc),s=ur.transition,u=$t;try{if(ur.transition=null,$t=16>i?16:i,Vs===null)var d=!1;else{if(i=Vs,Vs=null,qc=0,(Bt&6)!==0)throw Error(t(331));var v=Bt;for(Bt|=4,Ke=i.current;Ke!==null;){var M=Ke,C=M.child;if((Ke.flags&16)!==0){var B=M.deletions;if(B!==null){for(var W=0;W<B.length;W++){var fe=B[W];for(Ke=fe;Ke!==null;){var Te=Ke;switch(Te.tag){case 0:case 11:case 15:iu(8,Te,M)}var Ae=Te.child;if(Ae!==null)Ae.return=Te,Ke=Ae;else for(;Ke!==null;){Te=Ke;var Me=Te.sibling,We=Te.return;if(av(Te),Te===fe){Ke=null;break}if(Me!==null){Me.return=We,Ke=Me;break}Ke=We}}}var et=M.alternate;if(et!==null){var it=et.child;if(it!==null){et.child=null;do{var Sn=it.sibling;it.sibling=null,it=Sn}while(it!==null)}}Ke=M}}if((M.subtreeFlags&2064)!==0&&C!==null)C.return=M,Ke=C;else e:for(;Ke!==null;){if(M=Ke,(M.flags&2048)!==0)switch(M.tag){case 0:case 11:case 15:iu(9,M,M.return)}var te=M.sibling;if(te!==null){te.return=M.return,Ke=te;break e}Ke=M.return}}var q=i.current;for(Ke=q;Ke!==null;){C=Ke;var ae=C.child;if((C.subtreeFlags&2064)!==0&&ae!==null)ae.return=C,Ke=ae;else e:for(C=q;Ke!==null;){if(B=Ke,(B.flags&2048)!==0)try{switch(B.tag){case 0:case 11:case 15:Gc(9,B)}}catch(ot){_n(B,B.return,ot)}if(B===C){Ke=null;break e}var Ne=B.sibling;if(Ne!==null){Ne.return=B.return,Ke=Ne;break e}Ke=B.return}}if(Bt=v,Os(),Ct&&typeof Ct.onPostCommitFiberRoot=="function")try{Ct.onPostCommitFiberRoot(Ft,i)}catch{}d=!0}return d}finally{$t=u,ur.transition=s}}return!1}function Ev(i,s,u){s=Ra(u,s),s=H0(i,s,1),i=zs(i,s,1),s=hi(),i!==null&&(Ei(i,1,s),Ri(i,s))}function _n(i,s,u){if(i.tag===3)Ev(i,i,u);else for(;s!==null;){if(s.tag===3){Ev(s,i,u);break}else if(s.tag===1){var d=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof d.componentDidCatch=="function"&&(Hs===null||!Hs.has(d))){i=Ra(u,i),i=V0(s,i,1),s=zs(s,i,1),i=hi(),s!==null&&(Ei(s,1,i),Ri(s,i));break}}s=s.return}}function sE(i,s,u){var d=i.pingCache;d!==null&&d.delete(s),s=hi(),i.pingedLanes|=i.suspendedLanes&u,zn===i&&(qn&u)===u&&(Ln===4||Ln===3&&(qn&130023424)===qn&&500>ye()-Kh?No(i,0):$h|=u),Ri(i,s)}function wv(i,s){s===0&&((i.mode&1)===0?s=1:(s=Tr,Tr<<=1,(Tr&130023424)===0&&(Tr=4194304)));var u=hi();i=os(i,s),i!==null&&(Ei(i,s,u),Ri(i,u))}function oE(i){var s=i.memoizedState,u=0;s!==null&&(u=s.retryLane),wv(i,u)}function aE(i,s){var u=0;switch(i.tag){case 13:var d=i.stateNode,v=i.memoizedState;v!==null&&(u=v.retryLane);break;case 19:d=i.stateNode;break;default:throw Error(t(314))}d!==null&&d.delete(s),wv(i,u)}var Tv;Tv=function(i,s,u){if(i!==null)if(i.memoizedProps!==s.pendingProps||wi.current)Ai=!0;else{if((i.lanes&u)===0&&(s.flags&128)===0)return Ai=!1,q1(i,s,u);Ai=(i.flags&131072)!==0}else Ai=!1,cn&&(s.flags&1048576)!==0&&r0(s,Ac,s.index);switch(s.lanes=0,s.tag){case 2:var d=s.type;Hc(i,s),i=s.pendingProps;var v=ya(s,Jn.current);Aa(s,u),v=Ch(null,s,d,i,v,u);var M=Rh();return s.flags|=1,typeof v=="object"&&v!==null&&typeof v.render=="function"&&v.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,Ti(d)?(M=!0,Ec(s)):M=!1,s.memoizedState=v.state!==null&&v.state!==void 0?v.state:null,yh(s),v.updater=zc,s.stateNode=v,v._reactInternals=s,Ih(s,d,i,u),s=kh(null,s,d,!0,M,u)):(s.tag=0,cn&&M&&ch(s),di(null,s,v,u),s=s.child),s;case 16:d=s.elementType;e:{switch(Hc(i,s),i=s.pendingProps,v=d._init,d=v(d._payload),s.type=d,v=s.tag=uE(d),i=Rr(d,i),v){case 0:s=Oh(null,s,d,i,u);break e;case 1:s=Z0(null,s,d,i,u);break e;case 11:s=X0(null,s,d,i,u);break e;case 14:s=Y0(null,s,d,Rr(d.type,i),u);break e}throw Error(t(306,d,""))}return s;case 0:return d=s.type,v=s.pendingProps,v=s.elementType===d?v:Rr(d,v),Oh(i,s,d,v,u);case 1:return d=s.type,v=s.pendingProps,v=s.elementType===d?v:Rr(d,v),Z0(i,s,d,v,u);case 3:e:{if(Q0(s),i===null)throw Error(t(387));d=s.pendingProps,M=s.memoizedState,v=M.element,h0(i,s),Lc(s,d,null,u);var C=s.memoizedState;if(d=C.element,M.isDehydrated)if(M={element:d,isDehydrated:!1,cache:C.cache,pendingSuspenseBoundaries:C.pendingSuspenseBoundaries,transitions:C.transitions},s.updateQueue.baseState=M,s.memoizedState=M,s.flags&256){v=Ra(Error(t(423)),s),s=J0(i,s,d,u,v);break e}else if(d!==v){v=Ra(Error(t(424)),s),s=J0(i,s,d,u,v);break e}else for(Gi=Is(s.stateNode.containerInfo.firstChild),Vi=s,cn=!0,Cr=null,u=f0(s,null,d,u),s.child=u;u;)u.flags=u.flags&-3|4096,u=u.sibling;else{if(Ea(),d===v){s=ls(i,s,u);break e}di(i,s,d,u)}s=s.child}return s;case 5:return g0(s),i===null&&hh(s),d=s.type,v=s.pendingProps,M=i!==null?i.memoizedProps:null,C=v.children,rh(d,v)?C=null:M!==null&&rh(d,M)&&(s.flags|=32),K0(i,s),di(i,s,C,u),s.child;case 6:return i===null&&hh(s),null;case 13:return ev(i,s,u);case 4:return Sh(s,s.stateNode.containerInfo),d=s.pendingProps,i===null?s.child=wa(s,null,d,u):di(i,s,d,u),s.child;case 11:return d=s.type,v=s.pendingProps,v=s.elementType===d?v:Rr(d,v),X0(i,s,d,v,u);case 7:return di(i,s,s.pendingProps,u),s.child;case 8:return di(i,s,s.pendingProps.children,u),s.child;case 12:return di(i,s,s.pendingProps.children,u),s.child;case 10:e:{if(d=s.type._context,v=s.pendingProps,M=s.memoizedProps,C=v.value,sn(bc,d._currentValue),d._currentValue=C,M!==null)if(Ar(M.value,C)){if(M.children===v.children&&!wi.current){s=ls(i,s,u);break e}}else for(M=s.child,M!==null&&(M.return=s);M!==null;){var B=M.dependencies;if(B!==null){C=M.child;for(var W=B.firstContext;W!==null;){if(W.context===d){if(M.tag===1){W=as(-1,u&-u),W.tag=2;var fe=M.updateQueue;if(fe!==null){fe=fe.shared;var Te=fe.pending;Te===null?W.next=W:(W.next=Te.next,Te.next=W),fe.pending=W}}M.lanes|=u,W=M.alternate,W!==null&&(W.lanes|=u),vh(M.return,u,s),B.lanes|=u;break}W=W.next}}else if(M.tag===10)C=M.type===s.type?null:M.child;else if(M.tag===18){if(C=M.return,C===null)throw Error(t(341));C.lanes|=u,B=C.alternate,B!==null&&(B.lanes|=u),vh(C,u,s),C=M.sibling}else C=M.child;if(C!==null)C.return=M;else for(C=M;C!==null;){if(C===s){C=null;break}if(M=C.sibling,M!==null){M.return=C.return,C=M;break}C=C.return}M=C}di(i,s,v.children,u),s=s.child}return s;case 9:return v=s.type,d=s.pendingProps.children,Aa(s,u),v=ar(v),d=d(v),s.flags|=1,di(i,s,d,u),s.child;case 14:return d=s.type,v=Rr(d,s.pendingProps),v=Rr(d.type,v),Y0(i,s,d,v,u);case 15:return q0(i,s,s.type,s.pendingProps,u);case 17:return d=s.type,v=s.pendingProps,v=s.elementType===d?v:Rr(d,v),Hc(i,s),s.tag=1,Ti(d)?(i=!0,Ec(s)):i=!1,Aa(s,u),z0(s,d,v),Ih(s,d,v,u),kh(null,s,d,!0,i,u);case 19:return nv(i,s,u);case 22:return $0(i,s,u)}throw Error(t(156,s.tag))};function Av(i,s){return ie(i,s)}function lE(i,s,u,d){this.tag=i,this.key=u,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=d,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function cr(i,s,u,d){return new lE(i,s,u,d)}function rp(i){return i=i.prototype,!(!i||!i.isReactComponent)}function uE(i){if(typeof i=="function")return rp(i)?1:0;if(i!=null){if(i=i.$$typeof,i===X)return 11;if(i===ce)return 14}return 2}function js(i,s){var u=i.alternate;return u===null?(u=cr(i.tag,s,i.key,i.mode),u.elementType=i.elementType,u.type=i.type,u.stateNode=i.stateNode,u.alternate=i,i.alternate=u):(u.pendingProps=s,u.type=i.type,u.flags=0,u.subtreeFlags=0,u.deletions=null),u.flags=i.flags&14680064,u.childLanes=i.childLanes,u.lanes=i.lanes,u.child=i.child,u.memoizedProps=i.memoizedProps,u.memoizedState=i.memoizedState,u.updateQueue=i.updateQueue,s=i.dependencies,u.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},u.sibling=i.sibling,u.index=i.index,u.ref=i.ref,u}function Qc(i,s,u,d,v,M){var C=2;if(d=i,typeof i=="function")rp(i)&&(C=1);else if(typeof i=="string")C=5;else e:switch(i){case N:return Do(u.children,v,M,s);case k:C=8,v|=8;break;case b:return i=cr(12,u,s,v|2),i.elementType=b,i.lanes=M,i;case K:return i=cr(13,u,s,v),i.elementType=K,i.lanes=M,i;case se:return i=cr(19,u,s,v),i.elementType=se,i.lanes=M,i;case J:return Jc(u,v,M,s);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case A:C=10;break e;case H:C=9;break e;case X:C=11;break e;case ce:C=14;break e;case ee:C=16,d=null;break e}throw Error(t(130,i==null?i:typeof i,""))}return s=cr(C,u,s,v),s.elementType=i,s.type=d,s.lanes=M,s}function Do(i,s,u,d){return i=cr(7,i,d,s),i.lanes=u,i}function Jc(i,s,u,d){return i=cr(22,i,d,s),i.elementType=J,i.lanes=u,i.stateNode={isHidden:!1},i}function sp(i,s,u){return i=cr(6,i,null,s),i.lanes=u,i}function op(i,s,u){return s=cr(4,i.children!==null?i.children:[],i.key,s),s.lanes=u,s.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},s}function cE(i,s,u,d,v){this.tag=s,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=rr(0),this.expirationTimes=rr(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rr(0),this.identifierPrefix=d,this.onRecoverableError=v,this.mutableSourceEagerHydrationData=null}function ap(i,s,u,d,v,M,C,B,W){return i=new cE(i,s,u,B,W),s===1?(s=1,M===!0&&(s|=8)):s=0,M=cr(3,null,null,s),i.current=M,M.stateNode=i,M.memoizedState={element:d,isDehydrated:u,cache:null,transitions:null,pendingSuspenseBoundaries:null},yh(M),i}function fE(i,s,u){var d=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:d==null?null:""+d,children:i,containerInfo:s,implementation:u}}function Cv(i){if(!i)return Fs;i=i._reactInternals;e:{if(It(i)!==i||i.tag!==1)throw Error(t(170));var s=i;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(Ti(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(t(171))}if(i.tag===1){var u=i.type;if(Ti(u))return t0(i,u,s)}return s}function Rv(i,s,u,d,v,M,C,B,W){return i=ap(u,d,!0,i,v,M,C,B,W),i.context=Cv(null),u=i.current,d=hi(),v=Gs(u),M=as(d,v),M.callback=s??null,zs(u,M,v),i.current.lanes=v,Ei(i,v,d),Ri(i,d),i}function ef(i,s,u,d){var v=s.current,M=hi(),C=Gs(v);return u=Cv(u),s.context===null?s.context=u:s.pendingContext=u,s=as(M,C),s.payload={element:i},d=d===void 0?null:d,d!==null&&(s.callback=d),i=zs(v,s,C),i!==null&&(Nr(i,v,C,M),Nc(i,v,C)),C}function tf(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function bv(i,s){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var u=i.retryLane;i.retryLane=u!==0&&u<s?u:s}}function lp(i,s){bv(i,s),(i=i.alternate)&&bv(i,s)}function dE(){return null}var Pv=typeof reportError=="function"?reportError:function(i){console.error(i)};function up(i){this._internalRoot=i}nf.prototype.render=up.prototype.render=function(i){var s=this._internalRoot;if(s===null)throw Error(t(409));ef(i,s,null,null)},nf.prototype.unmount=up.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var s=i.containerInfo;Po(function(){ef(null,i,null,null)}),s[ns]=null}};function nf(i){this._internalRoot=i}nf.prototype.unstable_scheduleHydration=function(i){if(i){var s=h_();i={blockedOn:null,target:i,priority:s};for(var u=0;u<Ns.length&&s!==0&&s<Ns[u].priority;u++);Ns.splice(u,0,i),u===0&&g_(i)}};function cp(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function rf(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function Nv(){}function hE(i,s,u,d,v){if(v){if(typeof d=="function"){var M=d;d=function(){var fe=tf(C);M.call(fe)}}var C=Rv(s,d,i,0,null,!1,!1,"",Nv);return i._reactRootContainer=C,i[ns]=C.current,Wl(i.nodeType===8?i.parentNode:i),Po(),C}for(;v=i.lastChild;)i.removeChild(v);if(typeof d=="function"){var B=d;d=function(){var fe=tf(W);B.call(fe)}}var W=ap(i,0,!1,null,null,!1,!1,"",Nv);return i._reactRootContainer=W,i[ns]=W.current,Wl(i.nodeType===8?i.parentNode:i),Po(function(){ef(s,W,u,d)}),W}function sf(i,s,u,d,v){var M=u._reactRootContainer;if(M){var C=M;if(typeof v=="function"){var B=v;v=function(){var W=tf(C);B.call(W)}}ef(s,C,i,v)}else C=hE(u,s,i,v,d);return tf(C)}f_=function(i){switch(i.tag){case 3:var s=i.stateNode;if(s.current.memoizedState.isDehydrated){var u=Pn(s.pendingLanes);u!==0&&(Id(s,u|1),Ri(s,ye()),(Bt&6)===0&&(Na=ye()+500,Os()))}break;case 13:Po(function(){var d=os(i,1);if(d!==null){var v=hi();Nr(d,i,1,v)}}),lp(i,1)}},Ud=function(i){if(i.tag===13){var s=os(i,134217728);if(s!==null){var u=hi();Nr(s,i,134217728,u)}lp(i,134217728)}},d_=function(i){if(i.tag===13){var s=Gs(i),u=os(i,s);if(u!==null){var d=hi();Nr(u,i,s,d)}lp(i,s)}},h_=function(){return $t},p_=function(i,s){var u=$t;try{return $t=i,s()}finally{$t=u}},De=function(i,s,u){switch(s){case"input":if(Z(i,u),s=u.name,u.type==="radio"&&s!=null){for(u=i;u.parentNode;)u=u.parentNode;for(u=u.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<u.length;s++){var d=u[s];if(d!==i&&d.form===i.form){var v=Sc(d);if(!v)throw Error(t(90));rt(d),Z(d,v)}}}break;case"textarea":xe(i,u);break;case"select":s=u.value,s!=null&&O(i,!!u.multiple,s,!1)}},Ot=tp,on=Po;var pE={usingClientEntryPoint:!1,Events:[Yl,va,Sc,Oe,mt,tp]},au={findFiberByHostInstance:Mo,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},mE={bundleType:au.bundleType,version:au.version,rendererPackageName:au.rendererPackageName,rendererConfig:au.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:T.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=D(i),i===null?null:i.stateNode},findFiberByHostInstance:au.findFiberByHostInstance||dE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var of=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!of.isDisabled&&of.supportsFiber)try{Ft=of.inject(mE),Ct=of}catch{}}return bi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=pE,bi.createPortal=function(i,s){var u=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!cp(s))throw Error(t(200));return fE(i,s,null,u)},bi.createRoot=function(i,s){if(!cp(i))throw Error(t(299));var u=!1,d="",v=Pv;return s!=null&&(s.unstable_strictMode===!0&&(u=!0),s.identifierPrefix!==void 0&&(d=s.identifierPrefix),s.onRecoverableError!==void 0&&(v=s.onRecoverableError)),s=ap(i,1,!1,null,null,u,!1,d,v),i[ns]=s.current,Wl(i.nodeType===8?i.parentNode:i),new up(s)},bi.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var s=i._reactInternals;if(s===void 0)throw typeof i.render=="function"?Error(t(188)):(i=Object.keys(i).join(","),Error(t(268,i)));return i=D(s),i=i===null?null:i.stateNode,i},bi.flushSync=function(i){return Po(i)},bi.hydrate=function(i,s,u){if(!rf(s))throw Error(t(200));return sf(null,i,s,!0,u)},bi.hydrateRoot=function(i,s,u){if(!cp(i))throw Error(t(405));var d=u!=null&&u.hydratedSources||null,v=!1,M="",C=Pv;if(u!=null&&(u.unstable_strictMode===!0&&(v=!0),u.identifierPrefix!==void 0&&(M=u.identifierPrefix),u.onRecoverableError!==void 0&&(C=u.onRecoverableError)),s=Rv(s,null,i,1,u??null,v,!1,M,C),i[ns]=s.current,Wl(i),d)for(i=0;i<d.length;i++)u=d[i],v=u._getVersion,v=v(u._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[u,v]:s.mutableSourceEagerHydrationData.push(u,v);return new nf(s)},bi.render=function(i,s,u){if(!rf(s))throw Error(t(200));return sf(null,i,s,!1,u)},bi.unmountComponentAtNode=function(i){if(!rf(i))throw Error(t(40));return i._reactRootContainer?(Po(function(){sf(null,null,i,!1,function(){i._reactRootContainer=null,i[ns]=null})}),!0):!1},bi.unstable_batchedUpdates=tp,bi.unstable_renderSubtreeIntoContainer=function(i,s,u,d){if(!rf(u))throw Error(t(200));if(i==null||i._reactInternals===void 0)throw Error(t(38));return sf(i,s,u,!1,d)},bi.version="18.3.1-next-f1338f8080-20240426",bi}var zv;function TE(){if(zv)return hp.exports;zv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),hp.exports=wE(),hp.exports}var Bv;function AE(){if(Bv)return af;Bv=1;var o=TE();return af.createRoot=o.createRoot,af.hydrateRoot=o.hydrateRoot,af}var CE=AE(),Hv="1.3.30";function Iy(o,e,t){return Math.max(o,Math.min(e,t))}function RE(o,e,t){return(1-t)*o+t*e}function bE(o,e,t,n){return RE(o,e,1-Math.exp(-t*n))}function PE(o,e){return(o%e+e)%e}const NE=.05;var LE=class{constructor(){Xe(this,"isRunning",!1);Xe(this,"value",0);Xe(this,"from",0);Xe(this,"to",0);Xe(this,"currentTime",0);Xe(this,"lerp");Xe(this,"duration");Xe(this,"easing");Xe(this,"onUpdate")}advance(o){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=o;const n=Iy(0,this.currentTime/this.duration,1);e=n>=1;const r=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*r}else this.lerp?(this.value=bE(this.value,this.to,this.lerp*60,o),Math.abs(this.to-this.value)<NE&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(o,e,{lerp:t,duration:n,easing:r,onStart:a,onUpdate:l}){this.from=this.value=o,this.to=e,this.lerp=t,this.duration=n,this.easing=r,this.currentTime=0,this.isRunning=!0,a==null||a(),this.onUpdate=l}};function DE(o,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,o.apply(this,n)},e)}}var IE=class{constructor(o,e,{autoResize:t=!0,debounce:n=250}={}){Xe(this,"wrapper");Xe(this,"content");Xe(this,"width",0);Xe(this,"height",0);Xe(this,"scrollHeight",0);Xe(this,"scrollWidth",0);Xe(this,"debouncedResize");Xe(this,"wrapperResizeObserver");Xe(this,"contentResizeObserver");Xe(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Xe(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Xe(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=o,this.content=e,t&&(this.debouncedResize=DE(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var o,e;(o=this.wrapperResizeObserver)==null||o.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Uy=class{constructor(){Xe(this,"events",{})}emit(o,...e){var n;const t=this.events[o]||[];for(let r=0,a=t.length;r<a;r++)(n=t[r])==null||n.call(t,...e)}on(o,e){return this.events[o]?this.events[o].push(e):this.events[o]=[e],()=>{var t;this.events[o]=(t=this.events[o])==null?void 0:t.filter(n=>e!==n)}}off(o,e){var t;this.events[o]=(t=this.events[o])==null?void 0:t.filter(n=>e!==n)}destroy(){this.events={}}};const UE=100/6,Ys={passive:!1};function Vv(o,e){return o===1?UE:o===2?e:1}var FE=class{constructor(o,e={wheelMultiplier:1,touchMultiplier:1}){Xe(this,"element");Xe(this,"options");Xe(this,"touchStart",{x:0,y:0});Xe(this,"lastDelta",{x:0,y:0});Xe(this,"window",{width:0,height:0});Xe(this,"emitter",new Uy);Xe(this,"onTouchStart",o=>{const{clientX:e,clientY:t}=o.targetTouches?o.targetTouches[0]:o;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:o})});Xe(this,"onTouchMove",o=>{const{clientX:e,clientY:t}=o.targetTouches?o.targetTouches[0]:o,n=-(e-this.touchStart.x)*this.options.touchMultiplier,r=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:r},this.emitter.emit("scroll",{deltaX:n,deltaY:r,event:o})});Xe(this,"onTouchEnd",o=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:o})});Xe(this,"onWheel",o=>{let{deltaX:e,deltaY:t,deltaMode:n}=o;const r=Vv(n,this.window.width),a=Vv(n,this.window.height);e*=r,t*=a,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:o})});Xe(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=o,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Ys),this.element.addEventListener("touchstart",this.onTouchStart,Ys),this.element.addEventListener("touchmove",this.onTouchMove,Ys),this.element.addEventListener("touchend",this.onTouchEnd,Ys)}on(o,e){return this.emitter.on(o,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Ys),this.element.removeEventListener("touchstart",this.onTouchStart,Ys),this.element.removeEventListener("touchmove",this.onTouchMove,Ys),this.element.removeEventListener("touchend",this.onTouchEnd,Ys)}};const Gv=o=>Math.min(1,1.001-2**(-10*o)),uu=new WeakMap;var OE=class Fy{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:r=!0,syncTouch:a=!1,syncTouchLerp:l=.075,touchInertiaExponent:c=1.7,duration:f,easing:h,lerp:p=.1,infinite:g=!1,orientation:_="vertical",gestureOrientation:m=_==="horizontal"?"both":"vertical",touchMultiplier:E=1,wheelMultiplier:S=1,autoResize:y=!0,prevent:x,virtualScroll:P,overscroll:R=!0,autoRaf:T=!1,anchors:F=!1,autoToggle:U=!1,allowNestedScroll:N=!1,__experimental__naiveDimensions:k=!1,naiveDimensions:b=k,stopInertiaOnNavigate:A=!1,respectReducedMotion:H=!0}={}){Xe(this,"_isScrolling",!1);Xe(this,"_isStopped",!1);Xe(this,"_isLocked",!1);Xe(this,"_isManuallyLocked",!1);Xe(this,"_preventNextNativeScrollEvent",!1);Xe(this,"_resetVelocityTimeout",null);Xe(this,"_rafId",null);Xe(this,"_isDraggingSelection",!1);Xe(this,"nestedInstances",new Set);Xe(this,"_nestedSweepFrame",0);Xe(this,"_adopter",null);Xe(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Xe(this,"isTouching");Xe(this,"isIos");Xe(this,"time",0);Xe(this,"userData",{});Xe(this,"lastVelocity",0);Xe(this,"velocity",0);Xe(this,"direction",0);Xe(this,"options");Xe(this,"targetScroll");Xe(this,"animatedScroll");Xe(this,"animate",new LE);Xe(this,"emitter",new Uy);Xe(this,"dimensions");Xe(this,"virtualScroll");Xe(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Xe(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Xe(this,"onTransitionEnd",e=>{var t;(t=e.propertyName)!=null&&t.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Xe(this,"onClick",e=>{const t=e.composedPath().filter(r=>r instanceof HTMLAnchorElement&&r.href).map(r=>new URL(r.href)),n=new URL(window.location.href);if(this.options.anchors){const r=t.find(a=>n.host===a.host&&n.pathname===a.pathname&&a.hash);if(r){const a=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,l=decodeURIComponent(r.hash);this.scrollTo(l,a);return}}if(this.options.stopInertiaOnNavigate&&t.some(r=>n.host===r.host&&n.pathname!==r.pathname)){this.internalReset();return}});Xe(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Xe(this,"onVirtualScroll",e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:t,deltaY:n,event:r}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;const a=r.type.includes("touch"),l=r.type.includes("wheel");if(a&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";const c=t===0&&n===0;if(this.options.syncTouch&&a&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}const f=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&t===0,h=this.options.allowNestedScroll==="smooth";if(c||f&&!h)return;const p=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&p!==(this.isHorizontal?"horizontal":"vertical"))return;let g=r.composedPath();g=g.slice(0,g.indexOf(this.rootElement));const _=this.options.prevent,m=T=>{var F,U,N,k,b;return typeof _=="function"&&(_==null?void 0:_(T))||((F=T.hasAttribute)==null?void 0:F.call(T,"data-lenis-prevent"))||p==="vertical"&&((U=T.hasAttribute)==null?void 0:U.call(T,"data-lenis-prevent-vertical"))||p==="horizontal"&&((N=T.hasAttribute)==null?void 0:N.call(T,"data-lenis-prevent-horizontal"))||a&&((k=T.hasAttribute)==null?void 0:k.call(T,"data-lenis-prevent-touch"))||l&&((b=T.hasAttribute)==null?void 0:b.call(T,"data-lenis-prevent-wheel"))},E=g.find(T=>T instanceof HTMLElement&&(m(T)||this.options.allowNestedScroll&&this.hasNestedScroll(T,{deltaX:t,deltaY:n})));if(E){h&&(l&&this.options.smoothWheel||a&&this.options.syncTouch)&&!g.slice(g.indexOf(E)).some(T=>T instanceof HTMLElement&&m(T))&&this.isNestedAdoptable(E)&&this.adoptNestedScroller(E,e);return}if(f)return;const S=this.options.syncTouch&&a||this.options.smoothWheel&&l,y=!S&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!y){r.cancelable&&r.preventDefault();return}if(!S){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let x=n;this.options.gestureOrientation==="both"?x=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation==="horizontal"&&(x=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?x:n)>0||this.animatedScroll===this.limit&&(this._adopter?x:n)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();const P=a&&this.options.syncTouch,R=a&&r.type==="touchend";R&&(x=Math.sign(x)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+x,{programmatic:!1,...P?{lerp:R?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Xe(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Xe(this,"raf",e=>{const t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(const n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Hv,window.lenis||(window.lenis={}),window.lenis.version=Hv,_==="horizontal"&&(window.lenis.horizontal=!0),a===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof f=="number"&&typeof h!="function"?h=Gv:typeof h=="function"&&typeof f!="number"&&(f=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:r,syncTouch:a,syncTouchLerp:l,touchInertiaExponent:c,duration:f,easing:h,lerp:p,infinite:g,gestureOrientation:m,orientation:_,touchMultiplier:E,wheelMultiplier:S,autoResize:y,prevent:x,virtualScroll:P,overscroll:R,autoRaf:T,anchors:F,autoToggle:U,allowNestedScroll:N,naiveDimensions:b,stopInertiaOnNavigate:A,respectReducedMotion:H},this.dimensions=new IE(e,t,{autoResize:y}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new FE(n,{touchMultiplier:E,wheelMultiplier:S}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),uu.set(this.rootElement,this)}static get(e){return uu.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),uu.get(this.rootElement)===this&&uu.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;const r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;const a=r[0],l=r[r.length-1],c=40,f=Math.hypot(n.clientX-a.left,n.clientY-a.top)<=c,h=Math.hypot(n.clientX-l.right,n.clientY-l.bottom)<=c;return f||h}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:r=!1,programmatic:a=!0,lerp:l=a?this.options.lerp:void 0,duration:c=a?this.options.duration:void 0,easing:f=a?this.options.easing:void 0,onStart:h,onComplete:p,force:g=!1,userData:_}={}){if(this.prefersReducedMotion&&(a?n=!0:(l=1,c=void 0,f=void 0)),(this.isStopped||this._isLocked)&&!g)return;let m=e,E=t;if(typeof m=="string"&&["top","left","start","#"].includes(m))m=0;else if(typeof m=="string"&&["bottom","right","end"].includes(m))m=this.limit;else{let S=null;if(typeof m=="string"?(S=m.startsWith("#")?document.getElementById(m.slice(1)):document.querySelector(m),S||(m==="#top"?m=0:console.warn("Lenis: Target not found",m))):m instanceof Element&&(S=m),S){if(this.options.wrapper!==window){const F=this.rootElement.getBoundingClientRect();E-=this.isHorizontal?F.left:F.top}const y=S.getBoundingClientRect(),x=getComputedStyle(S),P=this.isHorizontal?Number.parseFloat(x.scrollMarginLeft):Number.parseFloat(x.scrollMarginTop),R=getComputedStyle(this.rootElement),T=this.isHorizontal?Number.parseFloat(R.scrollPaddingLeft):Number.parseFloat(R.scrollPaddingTop);m=(this.isHorizontal?y.left:y.top)+this.animatedScroll-(Number.isNaN(P)?0:P)-(Number.isNaN(T)?0:T)}}if(typeof m=="number"){if(m+=E,this.options.infinite){if(a){this.targetScroll=this.animatedScroll=this.scroll;const S=m-this.animatedScroll;S>this.limit/2?m-=this.limit:S<-this.limit/2&&(m+=this.limit)}}else m=Iy(0,m,this.limit);if(m===this.targetScroll){h==null||h(this),p==null||p(this);return}if(this.userData=_??{},n){this.animatedScroll=this.targetScroll=m,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),p==null||p(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}a||(this.targetScroll=m),typeof c=="number"&&typeof f!="function"?f=Gv:typeof f=="function"&&typeof c!="number"&&(c=1),this.animate.fromTo(this.animatedScroll,m,{duration:c,easing:f,lerp:l,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling="smooth",h==null||h(this)},onUpdate:(S,y)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=S-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=S,this.setScroll(this.scroll),a&&(this.targetScroll=S),y||this.emit(),y&&(this.internalReset(),this.emit(),p==null||p(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(uu.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){var h;const n=getComputedStyle(e),r=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,a=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,l=r&&!a?"horizontal":"vertical",c=(h=window.lenis)==null?void 0:h.horizontal,f=new Fy({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:l,gestureOrientation:l,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});f._adopter=this,window.lenis&&(window.lenis.horizontal=c),this.nestedInstances.add(f),t.event.type.includes("touch")&&(f.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,f.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,f.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,f.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),f.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){const r=Date.now();e._lenis||(e._lenis={});const a=e._lenis;let l,c,f,h,p,g,_,m,E,S;if(r-(a.time??0)>2e3){a.time=Date.now();const N=window.getComputedStyle(e);if(a.computedStyle=N,l=["auto","overlay","scroll"].includes(N.overflowX),c=["auto","overlay","scroll"].includes(N.overflowY),p=["auto"].includes(N.overscrollBehaviorX),g=["auto"].includes(N.overscrollBehaviorY),a.hasOverflowX=l,a.hasOverflowY=c,!(l||c))return!1;_=e.scrollWidth,m=e.scrollHeight,E=e.clientWidth,S=e.clientHeight,f=_>E,h=m>S,a.isScrollableX=f,a.isScrollableY=h,a.scrollWidth=_,a.scrollHeight=m,a.clientWidth=E,a.clientHeight=S,a.hasOverscrollBehaviorX=p,a.hasOverscrollBehaviorY=g}else f=a.isScrollableX,h=a.isScrollableY,l=a.hasOverflowX,c=a.hasOverflowY,_=a.scrollWidth,m=a.scrollHeight,E=a.clientWidth,S=a.clientHeight,p=a.hasOverscrollBehaviorX,g=a.hasOverscrollBehaviorY;if(!(l&&f||c&&h))return!1;const y=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";let x,P,R,T,F,U;if(y==="horizontal")x=Math.round(e.scrollLeft),P=_-E,R=t,T=l,F=f,U=p;else if(y==="vertical")x=Math.round(e.scrollTop),P=m-S,R=n,T=c,F=h,U=g;else return!1;return!U&&(x>=P||x<=0)?!0:(R>0?x<P:x>0)&&T&&F}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?PE(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function gs(o){if(o===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return o}function Oy(o,e){o.prototype=Object.create(e.prototype),o.prototype.constructor=o,o.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var er={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},zu={duration:.5,overwrite:!1,delay:0},bg,Kn,fn,_r=1e8,en=1/_r,gm=Math.PI*2,kE=gm/4,zE=0,ky=Math.sqrt,BE=Math.cos,HE=Math.sin,Wn=function(e){return typeof e=="string"},vn=function(e){return typeof e=="function"},Ts=function(e){return typeof e=="number"},Pg=function(e){return typeof e>"u"},Qr=function(e){return typeof e=="object"},Ii=function(e){return e!==!1},Ng=function(){return typeof window<"u"},lf=function(e){return vn(e)||Wn(e)},zy=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ci=Array.isArray,VE=/random\([^)]+\)/g,GE=/,\s*/g,Wv=/(?:-?\.?\d|\.)+/gi,By=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ja=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,gp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Hy=/[+-]=-?[.\d]+/,WE=/[^,'"\[\]\s]+/gi,jE=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,mn,Wr,_m,Lg,tr={},ld={},Vy,Gy=function(e){return(ld=pl(e,tr))&&Bi},Dg=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Bu=function(e,t){return!t&&console.warn(e)},Wy=function(e,t){return e&&(tr[e]=t)&&ld&&(ld[e]=t)||tr},Hu=function(){return 0},XE={suppressEvents:!0,isStart:!0,kill:!1},Yf={suppressEvents:!0,kill:!1},YE={suppressEvents:!0},Ig={},ao=[],vm={},jy,$i={},_p={},jv=30,qf=[],Ug="",Fg=function(e){var t=e[0],n,r;if(Qr(t)||vn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=qf.length;r--&&!qf[r].targetTest(t););n=qf[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new hS(e[r],n)))||e.splice(r,1);return e},Qo=function(e){return e._gsap||Fg(vr(e))[0]._gsap},Xy=function(e,t,n){return(n=e[t])&&vn(n)?e[t]():Pg(n)&&e.getAttribute&&e.getAttribute(t)||n},Ui=function(e,t){return(e=e.split(",")).forEach(t)||e},Mn=function(e){return Math.round(e*1e5)/1e5||0},pn=function(e){return Math.round(e*1e7)/1e7||0},il=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},qE=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},ud=function(){var e=ao.length,t=ao.slice(0),n,r;for(vm={},ao.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Og=function(e){return!!(e._initted||e._startAt||e.add)},Yy=function(e,t,n,r){ao.length&&!Kn&&ud(),e.render(t,n,!!(Kn&&t<0&&Og(e))),ao.length&&!Kn&&ud()},qy=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(WE).length<2?t:Wn(e)?e.trim():e},$y=function(e){return e},nr=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},$E=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},pl=function(e,t){for(var n in t)e[n]=t[n];return e},Xv=function o(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Qr(t[n])?o(e[n]||(e[n]={}),t[n]):t[n]);return e},cd=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Ru=function(e){var t=e.parent||mn,n=e.keyframes?$E(ci(e.keyframes)):nr;if(Ii(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},KE=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Ky=function(e,t,n,r,a){var l=e[r],c;if(a)for(c=t[a];l&&l[a]>c;)l=l._prev;return l?(t._next=l._next,l._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=l,t.parent=t._dp=e,t},Td=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var a=t._prev,l=t._next;a?a._next=l:e[n]===t&&(e[n]=l),l?l._prev=a:e[r]===t&&(e[r]=a),t._next=t._prev=t.parent=null},mo=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Jo=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},ZE=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},xm=function(e,t,n,r){return e._startAt&&(Kn?e._startAt.revert(Yf):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},QE=function o(e){return!e||e._ts&&o(e.parent)},Yv=function(e){return e._repeat?ml(e._tTime,e=e.duration()+e._rDelay)*e:0},ml=function(e,t){var n=Math.floor(e=pn(e/t));return e&&n===e?n-1:n},fd=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Ad=function(e){return e._end=pn(e._start+(e._tDur/Math.abs(e._ts||e._rts||en)||0))},Cd=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=pn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Ad(e),n._dirty||Jo(n,e)),e},Zy=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=fd(e.rawTime(),t),(!t._dur||Zu(0,t.totalDuration(),n)-t._tTime>en)&&t.render(n,!0)),Jo(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-en}},Yr=function(e,t,n,r){return t.parent&&mo(t),t._start=pn((Ts(n)?n:!n&&dd(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==mn?dr(e,n,t):e._time)+t._delay),t._end=pn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Ky(e,t,"_first","_last",e._sort?"_start":0),dd(t)||(e._recent=t),r||Zy(e,t),e._ts<0&&Cd(e,e._tTime),e},Qy=function(e,t){return(tr.ScrollTrigger||Dg("scrollTrigger",t))&&tr.ScrollTrigger.create(t,e)},Jy=function(e,t,n,r,a){if(zg(e,t,a),!e._initted)return 1;if(!n&&e._pt&&!Kn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&jy!==Zi.frame)return ao.push(e),e._lazy=[a,r],1},JE=function o(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||o(t))},dd=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},ew=function(e,t,n,r){var a=e.ratio,l=t<0||!t&&(!e._start&&JE(e)&&!(!e._initted&&dd(e))||(e._ts<0||e._dp._ts<0)&&!dd(e))?0:1,c=e._rDelay,f=0,h,p,g;if(c&&e._repeat&&(f=Zu(0,e._tDur,t),p=ml(f,c),e._yoyo&&p&1&&(l=1-l),p!==ml(e._tTime,c)&&(a=1-l,e.vars.repeatRefresh&&e._initted&&e.invalidate())),l!==a||Kn||r||e._zTime===en||!t&&e._zTime){if(!e._initted&&Jy(e,t,r,n,f))return;for(g=e._zTime,e._zTime=t||(n?en:0),n||(n=t&&!g),e.ratio=l,e._from&&(l=1-l),e._time=0,e._tTime=f,h=e._pt;h;)h.r(l,h.d),h=h._next;t<0&&xm(e,t,n,!0),e._onUpdate&&!n&&Qi(e,"onUpdate"),f&&e._repeat&&!n&&e.parent&&Qi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===l&&(l&&mo(e,1),!n&&!Kn&&(Qi(e,l?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},tw=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},gl=function(e,t,n,r){var a=e._repeat,l=pn(t)||0,c=e._tTime/e._tDur;return c&&!r&&(e._time*=l/e._dur),e._dur=l,e._tDur=a?a<0?1e10:pn(l*(a+1)+e._rDelay*a):l,c>0&&!r&&Cd(e,e._tTime=e._tDur*c),e.parent&&Ad(e),n||Jo(e.parent,e),e},qv=function(e){return e instanceof Li?Jo(e):gl(e,e._dur)},nw={_start:0,endTime:Hu,totalDuration:Hu},dr=function o(e,t,n){var r=e.labels,a=e._recent||nw,l=e.duration()>=_r?a.endTime(!1):e._dur,c,f,h;return Wn(t)&&(isNaN(t)||t in r)?(f=t.charAt(0),h=t.substr(-1)==="%",c=t.indexOf("="),f==="<"||f===">"?(c>=0&&(t=t.replace(/=/,"")),(f==="<"?a._start:a.endTime(a._repeat>=0))+(parseFloat(t.substr(1))||0)*(h?(c<0?a:n).totalDuration()/100:1)):c<0?(t in r||(r[t]=l),r[t]):(f=parseFloat(t.charAt(c-1)+t.substr(c+1)),h&&n&&(f=f/100*(ci(n)?n[0]:n).totalDuration()),c>1?o(e,t.substr(0,c-1),n)+f:l+f)):t==null?l:+t},bu=function(e,t,n){var r=Ts(t[1]),a=(r?2:1)+(e<2?0:1),l=t[a],c,f;if(r&&(l.duration=t[1]),l.parent=n,e){for(c=l,f=n;f&&!("immediateRender"in c);)c=f.vars.defaults||{},f=Ii(f.vars.inherit)&&f.parent;l.immediateRender=Ii(c.immediateRender),e<2?l.runBackwards=1:l.startAt=t[a-1]}return new bn(t[0],l,t[a+1])},So=function(e,t){return e||e===0?t(e):t},Zu=function(e,t,n){return n<e?e:n>t?t:n},li=function(e,t){return!Wn(e)||!(t=jE.exec(e))?"":t[1]},iw=function(e,t,n){return So(n,function(r){return Zu(e,t,r)})},ym=[].slice,eS=function(e,t){return e&&Qr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Qr(e[0]))&&!e.nodeType&&e!==Wr},rw=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var a;return Wn(r)&&!t||eS(r,1)?(a=n).push.apply(a,vr(r)):n.push(r)})||n},vr=function(e,t,n){return fn&&!t&&fn.selector?fn.selector(e):Wn(e)&&!n&&(_m||!_l())?ym.call((t||Lg).querySelectorAll(e),0):ci(e)?rw(e,n):eS(e)?ym.call(e,0):e?[e]:[]},Sm=function(e){return e=vr(e)[0]||Bu("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return vr(t,n.querySelectorAll?n:n===e?Bu("Invalid scope")||Lg.createElement("div"):e)}},tS=function(e){return e.sort(function(){return .5-Math.random()})},nS=function(e){if(vn(e))return e;var t=Qr(e)?e:{each:e},n=ea(t.ease),r=t.from||0,a=parseFloat(t.base)||0,l={},c=r>0&&r<1,f=isNaN(r)||c,h=t.axis,p=r,g=r;return Wn(r)?p=g={center:.5,edges:.5,end:1}[r]||0:!c&&f&&(p=r[0],g=r[1]),function(_,m,E){var S=(E||t).length,y=l[S],x,P,R,T,F,U,N,k,b;if(!y){if(b=t.grid==="auto"?0:(t.grid||[1,_r])[1],!b){for(N=-_r;N<(N=E[b++].getBoundingClientRect().left)&&b<S;);b<S&&b--}for(y=l[S]=[],x=f?Math.min(b,S)*p-.5:r%b,P=b===_r?0:f?S*g/b-.5:r/b|0,N=0,k=_r,U=0;U<S;U++)R=U%b-x,T=P-(U/b|0),y[U]=F=h?Math.abs(h==="y"?T:R):ky(R*R+T*T),F>N&&(N=F),F<k&&(k=F);r==="random"&&tS(y),y.max=N-k,y.min=k,y.v=S=(parseFloat(t.amount)||parseFloat(t.each)*(b>S?S-1:h?h==="y"?S/b:b:Math.max(b,S/b))||0)*(r==="edges"?-1:1),y.b=S<0?a-S:a,y.u=li(t.amount||t.each)||0,n=n&&S<0?_w(n):n}return S=(y[_]-y.min)/y.max||0,pn(y.b+(n?n(S):S)*y.v)+y.u}},Mm=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=pn(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Ts(n)?0:li(n))}},iS=function(e,t){var n=ci(e),r,a;return!n&&Qr(e)&&(r=n=e.radius||_r,e.values?(e=vr(e.values),(a=!Ts(e[0]))&&(r*=r)):e=Mm(e.increment)),So(t,n?vn(e)?function(l){return a=e(l),Math.abs(a-l)<=r?a:l}:function(l){for(var c=parseFloat(a?l.x:l),f=parseFloat(a?l.y:0),h=_r,p=0,g=e.length,_,m;g--;)a?(_=e[g].x-c,m=e[g].y-f,_=_*_+m*m):_=Math.abs(e[g]-c),_<h&&(h=_,p=g);return p=!r||h<=r?e[p]:l,a||p===l||Ts(l)?p:p+li(l)}:Mm(e))},rS=function(e,t,n,r){return So(ci(e)?!t:n===!0?!!(n=0):!r,function(){return ci(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},sw=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(a,l){return l(a)},r)}},ow=function(e,t){return function(n){return e(parseFloat(n))+(t||li(n))}},aw=function(e,t,n){return oS(e,t,0,1,n)},sS=function(e,t,n){return So(n,function(r){return e[~~t(r)]})},lw=function o(e,t,n){var r=t-e;return ci(e)?sS(e,o(0,e.length),t):So(n,function(a){return(r+(a-e)%r)%r+e})},uw=function o(e,t,n){var r=t-e,a=r*2;return ci(e)?sS(e,o(0,e.length-1),t):So(n,function(l){return l=(a+(l-e)%a)%a||0,e+(l>r?a-l:l)})},Vu=function(e){return e.replace(VE,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(GE);return rS(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},oS=function(e,t,n,r,a){var l=t-e,c=r-n;return So(a,function(f){return n+((f-e)/l*c||0)})},cw=function o(e,t,n,r){var a=isNaN(e+t)?0:function(m){return(1-m)*e+m*t};if(!a){var l=Wn(e),c={},f,h,p,g,_;if(n===!0&&(r=1)&&(n=null),l)e={p:e},t={p:t};else if(ci(e)&&!ci(t)){for(p=[],g=e.length,_=g-2,h=1;h<g;h++)p.push(o(e[h-1],e[h]));g--,a=function(E){E*=g;var S=Math.min(_,~~E);return p[S](E-S)},n=t}else r||(e=pl(ci(e)?[]:{},e));if(!p){for(f in t)kg.call(c,e,f,"get",t[f]);a=function(E){return Vg(E,c)||(l?e.p:e)}}}return So(n,a)},$v=function(e,t,n){var r=e.labels,a=_r,l,c,f;for(l in r)c=r[l]-t,c<0==!!n&&c&&a>(c=Math.abs(c))&&(f=l,a=c);return f},Qi=function(e,t,n){var r=e.vars,a=r[t],l=fn,c=e._ctx,f,h,p;if(a)return f=r[t+"Params"],h=r.callbackScope||e,n&&ao.length&&ud(),c&&(fn=c),p=f?a.apply(h,f):a.call(h),fn=l,p},vu=function(e){return mo(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Kn),e.progress()<1&&Qi(e,"onInterrupt"),e},el,aS=[],lS=function(e){if(e)if(e=!e.name&&e.default||e,Ng()||e.headless){var t=e.name,n=vn(e),r=t&&!n&&e.init?function(){this._props=[]}:e,a={init:Hu,render:Vg,add:kg,kill:Cw,modifier:Aw,rawVars:0},l={targetTest:0,get:0,getSetter:Hg,aliases:{},register:0};if(_l(),e!==r){if($i[t])return;nr(r,nr(cd(e,a),l)),pl(r.prototype,pl(a,cd(e,l))),$i[r.prop=t]=r,e.targetTest&&(qf.push(r),Ig[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Wy(t,r),e.register&&e.register(Bi,r,Fi)}else aS.push(e)},nn=255,xu={aqua:[0,nn,nn],lime:[0,nn,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,nn],navy:[0,0,128],white:[nn,nn,nn],olive:[128,128,0],yellow:[nn,nn,0],orange:[nn,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[nn,0,0],pink:[nn,192,203],cyan:[0,nn,nn],transparent:[nn,nn,nn,0]},vp=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*nn+.5|0},uS=function(e,t,n){var r=e?Ts(e)?[e>>16,e>>8&nn,e&nn]:0:xu.black,a,l,c,f,h,p,g,_,m,E;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),xu[e])r=xu[e];else if(e.charAt(0)==="#"){if(e.length<6&&(a=e.charAt(1),l=e.charAt(2),c=e.charAt(3),e="#"+a+a+l+l+c+c+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&nn,r&nn,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&nn,e&nn]}else if(e.substr(0,3)==="hsl"){if(r=E=e.match(Wv),!t)f=+r[0]%360/360,h=+r[1]/100,p=+r[2]/100,l=p<=.5?p*(h+1):p+h-p*h,a=p*2-l,r.length>3&&(r[3]*=1),r[0]=vp(f+1/3,a,l),r[1]=vp(f,a,l),r[2]=vp(f-1/3,a,l);else if(~e.indexOf("="))return r=e.match(By),n&&r.length<4&&(r[3]=1),r}else r=e.match(Wv)||xu.transparent;r=r.map(Number)}return t&&!E&&(a=r[0]/nn,l=r[1]/nn,c=r[2]/nn,g=Math.max(a,l,c),_=Math.min(a,l,c),p=(g+_)/2,g===_?f=h=0:(m=g-_,h=p>.5?m/(2-g-_):m/(g+_),f=g===a?(l-c)/m+(l<c?6:0):g===l?(c-a)/m+2:(a-l)/m+4,f*=60),r[0]=~~(f+.5),r[1]=~~(h*100+.5),r[2]=~~(p*100+.5)),n&&r.length<4&&(r[3]=1),r},cS=function(e){var t=[],n=[],r=-1;return e.split(lo).forEach(function(a){var l=a.match(Ja)||[];t.push.apply(t,l),n.push(r+=l.length+1)}),t.c=n,t},Kv=function(e,t,n){var r="",a=(e+r).match(lo),l=t?"hsla(":"rgba(",c=0,f,h,p,g;if(!a)return e;if(a=a.map(function(_){return(_=uS(_,t,1))&&l+(t?_[0]+","+_[1]+"%,"+_[2]+"%,"+_[3]:_.join(","))+")"}),n&&(p=cS(e),f=n.c,f.join(r)!==p.c.join(r)))for(h=e.replace(lo,"1").split(Ja),g=h.length-1;c<g;c++)r+=h[c]+(~f.indexOf(c)?a.shift()||l+"0,0,0,0)":(p.length?p:a.length?a:n).shift());if(!h)for(h=e.split(lo),g=h.length-1;c<g;c++)r+=h[c]+a[c];return r+h[g]},lo=(function(){var o="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in xu)o+="|"+e+"\\b";return new RegExp(o+")","gi")})(),fw=/hsl[a]?\(/,fS=function(e){var t=e.join(" "),n;if(lo.lastIndex=0,lo.test(t))return n=fw.test(t),e[1]=Kv(e[1],n),e[0]=Kv(e[0],n,cS(e[1])),!0},Gu,Zi=(function(){var o=Date.now,e=500,t=33,n=o(),r=n,a=1e3/240,l=a,c=[],f,h,p,g,_,m,E=function S(y){var x=o()-r,P=y===!0,R,T,F,U;if((x>e||x<0)&&(n+=x-t),r+=x,F=r-n,R=F-l,(R>0||P)&&(U=++g.frame,_=F-g.time*1e3,g.time=F=F/1e3,l+=R+(R>=a?0:a-R),T=1),P||(f=h(S)),T)for(m=0;m<c.length;m++)c[m](F,_,U,y)};return g={time:0,frame:0,tick:function(){E(!0)},deltaRatio:function(y){return _/(1e3/(y||60))},wake:function(){Vy&&(!_m&&Ng()&&(Wr=_m=window,Lg=Wr.document||{},tr.gsap=Bi,(Wr.gsapVersions||(Wr.gsapVersions=[])).push(Bi.version),Gy(ld||Wr.GreenSockGlobals||!Wr.gsap&&Wr||{}),aS.forEach(lS)),p=typeof requestAnimationFrame<"u"&&requestAnimationFrame,f&&g.sleep(),h=p||function(y){return setTimeout(y,l-g.time*1e3+1|0)},Gu=1,E(2))},sleep:function(){(p?cancelAnimationFrame:clearTimeout)(f),Gu=0,h=Hu},lagSmoothing:function(y,x){e=y||1/0,t=Math.min(x||33,e)},fps:function(y){a=1e3/(y||240),l=g.time*1e3+a},add:function(y,x,P){var R=x?function(T,F,U,N){y(T,F,U,N),g.remove(R)}:y;return g.remove(y),c[P?"unshift":"push"](R),_l(),R},remove:function(y,x){~(x=c.indexOf(y))&&c.splice(x,1)&&m>=x&&m--},_listeners:c},g})(),_l=function(){return!Gu&&Zi.wake()},zt={},dw=/^[\d.\-M][\d.\-,\s]/,hw=/["']/g,pw=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],a=1,l=n.length,c,f,h;a<l;a++)f=n[a],c=a!==l-1?f.lastIndexOf(","):f.length,h=f.substr(0,c),t[r]=isNaN(h)?h.replace(hw,"").trim():+h,r=f.substr(c+1).trim();return t},mw=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},gw=function(e){var t=(e+"").split("("),n=zt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[pw(t[1])]:mw(e).split(",").map(qy)):zt._CE&&dw.test(e)?zt._CE("",e):n},_w=function(e){return function(t){return 1-e(1-t)}},ea=function(e,t){return e&&(vn(e)?e:zt[e]||gw(e))||t},ca=function(e,t,n,r){n===void 0&&(n=function(f){return 1-t(1-f)}),r===void 0&&(r=function(f){return f<.5?t(f*2)/2:1-t((1-f)*2)/2});var a={easeIn:t,easeOut:n,easeInOut:r},l;return Ui(e,function(c){zt[c]=tr[c]=a,zt[l=c.toLowerCase()]=n;for(var f in a)zt[l+(f==="easeIn"?".in":f==="easeOut"?".out":".inOut")]=zt[c+"."+f]=a[f]}),a},dS=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},xp=function o(e,t,n){var r=t>=1?t:1,a=(n||(e?.3:.45))/(t<1?t:1),l=a/gm*(Math.asin(1/r)||0),c=function(p){return p===1?1:r*Math.pow(2,-10*p)*HE((p-l)*a)+1},f=e==="out"?c:e==="in"?function(h){return 1-c(1-h)}:dS(c);return a=gm/a,f.config=function(h,p){return o(e,h,p)},f},yp=function o(e,t){t===void 0&&(t=1.70158);var n=function(l){return l?--l*l*((t+1)*l+t)+1:0},r=e==="out"?n:e==="in"?function(a){return 1-n(1-a)}:dS(n);return r.config=function(a){return o(e,a)},r};Ui("Linear,Quad,Cubic,Quart,Quint,Strong",function(o,e){var t=e<5?e+1:e;ca(o+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});zt.Linear.easeNone=zt.none=zt.Linear.easeIn;ca("Elastic",xp("in"),xp("out"),xp());(function(o,e){var t=1/e,n=2*t,r=2.5*t,a=function(c){return c<t?o*c*c:c<n?o*Math.pow(c-1.5/e,2)+.75:c<r?o*(c-=2.25/e)*c+.9375:o*Math.pow(c-2.625/e,2)+.984375};ca("Bounce",function(l){return 1-a(1-l)},a)})(7.5625,2.75);ca("Expo",function(o){return Math.pow(2,10*(o-1))*o+o*o*o*o*o*o*(1-o)});ca("Circ",function(o){return-(ky(1-o*o)-1)});ca("Sine",function(o){return o===1?1:-BE(o*kE)+1});ca("Back",yp("in"),yp("out"),yp());zt.SteppedEase=zt.steps=tr.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),a=t?1:0,l=1-en;return function(c){return((r*Zu(0,l,c)|0)+a)*n}}};zu.ease=zt["quad.out"];Ui("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(o){return Ug+=o+","+o+"Params,"});var hS=function(e,t){this.id=zE++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Xy,this.set=t?t.getSetter:Hg},Wu=(function(){function o(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,gl(this,+t.duration,1,1),this.data=t.data,fn&&(this._ctx=fn,fn.data.push(this)),Gu||Zi.wake()}var e=o.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,gl(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(_l(),!arguments.length)return this._tTime;var a=this._dp;if(a&&a.smoothChildTiming&&this._ts){for(Cd(this,n),!a._dp||a.parent||Zy(a,this);a&&a.parent;)a.parent._time!==a._start+(a._ts>=0?a._tTime/a._ts:(a.totalDuration()-a._tTime)/-a._ts)&&a.totalTime(a._tTime,!0),a=a.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Yr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===en||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Yy(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Yv(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Yv(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var a=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*a,r):this._repeat?ml(this._tTime,a)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-en?0:this._rts;if(this._rts===n)return this;var a=this.parent&&this._ts?fd(this.parent._time,this):this._tTime,l=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-en?0:this._rts;var c=this.totalDuration();return(l!==this._rts<0||a>0&&a<c)&&this.totalTime(Zu(-Math.abs(this._delay),c,a),r!==!1),Ad(this),ZE(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{_l(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,a=this.progress()===1&&Math.abs(this._zTime)!==en,l;if(a)for(this._tTime-=en,l=this._first;l;){if(!l._dur&&l._zTime<0&&l._ts&&l._start<=r+en){a=!1;break}l=l._next}this.totalTime(r,a)}return this},e.startTime=function(n){if(arguments.length){this._start=pn(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Yr(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Ii(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?fd(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=YE);var r=Kn;return Kn=n,Og(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Kn=r,this},e.globalTime=function(n){for(var r=this,a=arguments.length?n:r.rawTime();r;)a=r._start+a/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):a},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,qv(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,qv(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(dr(this,n),Ii(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,Ii(r)),this._dur||(this._zTime=-en),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-en:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-en,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,a;return!!(!n||this._ts&&this._initted&&n.isActive()&&(a=n.rawTime(!0))>=r&&a<this.endTime(!0)-en)},e.eventCallback=function(n,r,a){var l=this.vars;return arguments.length>1?(r?(l[n]=r,a&&(l[n+"Params"]=a),n==="onUpdate"&&(this._onUpdate=r)):delete l[n],this):l[n]},e.then=function(n){var r=this,a=r._prom;return new Promise(function(l){var c=vn(n)?n:$y,f=function(){var p=r.then;r.then=null,a&&a(),vn(c)&&(c=c(r))&&(c.then||c===r)&&(r.then=p),l(c),r.then=p};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?f():r._prom=f})},e.kill=function(){vu(this)},o})();nr(Wu.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-en,_prom:0,_ps:!1,_rts:1});var Li=(function(o){Oy(e,o);function e(n,r){var a;return n===void 0&&(n={}),a=o.call(this,n)||this,a.labels={},a.smoothChildTiming=!!n.smoothChildTiming,a.autoRemoveChildren=!!n.autoRemoveChildren,a._sort=Ii(n.sortChildren),mn&&Yr(n.parent||mn,gs(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),n.scrollTrigger&&Qy(gs(a),n.scrollTrigger),a}var t=e.prototype;return t.to=function(r,a,l){return bu(0,arguments,this),this},t.from=function(r,a,l){return bu(1,arguments,this),this},t.fromTo=function(r,a,l,c){return bu(2,arguments,this),this},t.set=function(r,a,l){return a.duration=0,a.parent=this,Ru(a).repeatDelay||(a.repeat=0),a.immediateRender=!!a.immediateRender,new bn(r,a,dr(this,l),1),this},t.call=function(r,a,l){return Yr(this,bn.delayedCall(0,r,a),l)},t.staggerTo=function(r,a,l,c,f,h,p){return l.duration=a,l.stagger=l.stagger||c,l.onComplete=h,l.onCompleteParams=p,l.parent=this,new bn(r,l,dr(this,f)),this},t.staggerFrom=function(r,a,l,c,f,h,p){return l.runBackwards=1,Ru(l).immediateRender=Ii(l.immediateRender),this.staggerTo(r,a,l,c,f,h,p)},t.staggerFromTo=function(r,a,l,c,f,h,p,g){return c.startAt=l,Ru(c).immediateRender=Ii(c.immediateRender),this.staggerTo(r,a,c,f,h,p,g)},t.render=function(r,a,l){var c=this._time,f=this._dirty?this.totalDuration():this._tDur,h=this._dur,p=r<=0?0:pn(r),g=this._zTime<0!=r<0&&(this._initted||!h),_,m,E,S,y,x,P,R,T,F,U,N;if(this!==mn&&p>f&&r>=0&&(p=f),p!==this._tTime||l||g){if(c!==this._time&&h&&(p+=this._time-c,r+=this._time-c),_=p,T=this._start,R=this._ts,x=!R,g&&(h||(c=this._zTime),(r||!a)&&(this._zTime=r)),this._repeat){if(U=this._yoyo,y=h+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(y*100+r,a,l);if(_=pn(p%y),p===f?(S=this._repeat,_=h):(F=pn(p/y),S=~~F,S&&S===F&&(_=h,S--),_>h&&(_=h)),F=ml(this._tTime,y),!c&&this._tTime&&F!==S&&this._tTime-F*y-this._dur<=0&&(F=S),U&&S&1&&(_=h-_,N=1),S!==F&&!this._lock){var k=U&&F&1,b=k===(U&&S&1);if(S<F&&(k=!k),c=k?0:p%h?h:p,this._lock=1,this.render(c||(N?0:pn(S*y)),a,!h)._lock=0,this._tTime=p,!a&&this.parent&&Qi(this,"onRepeat"),this.vars.repeatRefresh&&!N&&(this.invalidate()._lock=1,F=S),c&&c!==this._time||x!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(h=this._dur,f=this._tDur,b&&(this._lock=2,c=k?h:-1e-4,this.render(c,!0),this.vars.repeatRefresh&&!N&&this.invalidate()),this._lock=0,!this._ts&&!x)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(P=tw(this,pn(c),pn(_)),P&&(p-=_-(_=P._start))),this._tTime=p,this._time=_,this._act=!!R,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,c=0),!c&&p&&h&&!a&&!F&&(Qi(this,"onStart"),this._tTime!==p))return this;if(_>=c&&r>=0)for(m=this._first;m;){if(E=m._next,(m._act||_>=m._start)&&m._ts&&P!==m){if(m.parent!==this)return this.render(r,a,l);if(m.render(m._ts>0?(_-m._start)*m._ts:(m._dirty?m.totalDuration():m._tDur)+(_-m._start)*m._ts,a,l),_!==this._time||!this._ts&&!x){P=0,E&&(p+=this._zTime=-en);break}}m=E}else{m=this._last;for(var A=r<0?r:_;m;){if(E=m._prev,(m._act||A<=m._end)&&m._ts&&P!==m){if(m.parent!==this)return this.render(r,a,l);if(m.render(m._ts>0?(A-m._start)*m._ts:(m._dirty?m.totalDuration():m._tDur)+(A-m._start)*m._ts,a,l||Kn&&Og(m)),_!==this._time||!this._ts&&!x){P=0,E&&(p+=this._zTime=A?-en:en);break}}m=E}}if(P&&!a&&(this.pause(),P.render(_>=c?0:-en)._zTime=_>=c?1:-1,this._ts))return this._start=T,Ad(this),this.render(r,a,l);this._onUpdate&&!a&&Qi(this,"onUpdate",!0),(p===f&&this._tTime>=this.totalDuration()||!p&&c)&&(T===this._start||Math.abs(R)!==Math.abs(this._ts))&&(this._lock||((r||!h)&&(p===f&&this._ts>0||!p&&this._ts<0)&&mo(this,1),!a&&!(r<0&&!c)&&(p||c||!f)&&(Qi(this,p===f&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(p<f&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,a){var l=this;if(Ts(a)||(a=dr(this,a,r)),!(r instanceof Wu)){if(ci(r))return r.forEach(function(c){return l.add(c,a)}),this;if(Wn(r))return this.addLabel(r,a);if(vn(r))r=bn.delayedCall(0,r);else return this}return this!==r?Yr(this,r,a):this},t.getChildren=function(r,a,l,c){r===void 0&&(r=!0),a===void 0&&(a=!0),l===void 0&&(l=!0),c===void 0&&(c=-_r);for(var f=[],h=this._first;h;)h._start>=c&&(h instanceof bn?a&&f.push(h):(l&&f.push(h),r&&f.push.apply(f,h.getChildren(!0,a,l)))),h=h._next;return f},t.getById=function(r){for(var a=this.getChildren(1,1,1),l=a.length;l--;)if(a[l].vars.id===r)return a[l]},t.remove=function(r){return Wn(r)?this.removeLabel(r):vn(r)?this.killTweensOf(r):(r.parent===this&&Td(this,r),r===this._recent&&(this._recent=this._last),Jo(this))},t.totalTime=function(r,a){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=pn(Zi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),o.prototype.totalTime.call(this,r,a),this._forcing=0,this):this._tTime},t.addLabel=function(r,a){return this.labels[r]=dr(this,a),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,a,l){var c=bn.delayedCall(0,a||Hu,l);return c.data="isPause",this._hasPause=1,Yr(this,c,dr(this,r))},t.removePause=function(r){var a=this._first;for(r=dr(this,r);a;)a._start===r&&a.data==="isPause"&&mo(a),a=a._next},t.killTweensOf=function(r,a,l){for(var c=this.getTweensOf(r,l),f=c.length;f--;)no!==c[f]&&c[f].kill(r,a);return this},t.getTweensOf=function(r,a){for(var l=[],c=vr(r),f=this._first,h=Ts(a),p;f;)f instanceof bn?qE(f._targets,c)&&(h?(!no||f._initted&&f._ts)&&f.globalTime(0)<=a&&f.globalTime(f.totalDuration())>a:!a||f.isActive())&&l.push(f):(p=f.getTweensOf(c,a)).length&&l.push.apply(l,p),f=f._next;return l},t.tweenTo=function(r,a){a=a||{};var l=this,c=dr(l,r),f=a,h=f.startAt,p=f.onStart,g=f.onStartParams,_=f.immediateRender,m,E=bn.to(l,nr({ease:a.ease||"none",lazy:!1,immediateRender:!1,time:c,overwrite:"auto",duration:a.duration||Math.abs((c-(h&&"time"in h?h.time:l._time))/l.timeScale())||en,onStart:function(){if(l.pause(),!m){var y=a.duration||Math.abs((c-(h&&"time"in h?h.time:l._time))/l.timeScale());E._dur!==y&&gl(E,y,0,1).render(E._time,!0,!0),m=1}p&&p.apply(E,g||[])}},a));return _?E.render(0):E},t.tweenFromTo=function(r,a,l){return this.tweenTo(a,nr({startAt:{time:dr(this,r)}},l))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),$v(this,dr(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),$v(this,dr(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+en)},t.shiftChildren=function(r,a,l){l===void 0&&(l=0);var c=this._first,f=this.labels,h;for(r=pn(r);c;)c._start>=l&&(c._start+=r,c._end+=r),c=c._next;if(a)for(h in f)f[h]>=l&&(f[h]+=r);return Jo(this)},t.invalidate=function(r){var a=this._first;for(this._lock=0;a;)a.invalidate(r),a=a._next;return o.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var a=this._first,l;a;)l=a._next,this.remove(a),a=l;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Jo(this)},t.totalDuration=function(r){var a=0,l=this,c=l._last,f=_r,h,p,g;if(arguments.length)return l.timeScale((l._repeat<0?l.duration():l.totalDuration())/(l.reversed()?-r:r));if(l._dirty){for(g=l.parent;c;)h=c._prev,c._dirty&&c.totalDuration(),p=c._start,p>f&&l._sort&&c._ts&&!l._lock?(l._lock=1,Yr(l,c,p-c._delay,1)._lock=0):f=p,p<0&&c._ts&&(a-=p,(!g&&!l._dp||g&&g.smoothChildTiming)&&(l._start+=pn(p/l._ts),l._time-=p,l._tTime-=p),l.shiftChildren(-p,!1,-1/0),f=0),c._end>a&&c._ts&&(a=c._end),c=h;gl(l,l===mn&&l._time>a?l._time:a,1,1),l._dirty=0}return l._tDur},e.updateRoot=function(r){if(mn._ts&&(Yy(mn,fd(r,mn)),jy=Zi.frame),Zi.frame>=jv){jv+=er.autoSleep||120;var a=mn._first;if((!a||!a._ts)&&er.autoSleep&&Zi._listeners.length<2){for(;a&&!a._ts;)a=a._next;a||Zi.sleep()}}},e})(Wu);nr(Li.prototype,{_lock:0,_hasPause:0,_forcing:0});var vw=function(e,t,n,r,a,l,c){var f=new Fi(this._pt,e,t,0,1,vS,null,a),h=0,p=0,g,_,m,E,S,y,x,P;for(f.b=n,f.e=r,n+="",r+="",(x=~r.indexOf("random("))&&(r=Vu(r)),l&&(P=[n,r],l(P,e,t),n=P[0],r=P[1]),_=n.match(gp)||[];g=gp.exec(r);)E=g[0],S=r.substring(h,g.index),m?m=(m+1)%5:S.substr(-5)==="rgba("&&(m=1),E!==_[p++]&&(y=parseFloat(_[p-1])||0,f._pt={_next:f._pt,p:S||p===1?S:",",s:y,c:E.charAt(1)==="="?il(y,E)-y:parseFloat(E)-y,m:m&&m<4?Math.round:0},h=gp.lastIndex);return f.c=h<r.length?r.substring(h,r.length):"",f.fp=c,(Hy.test(r)||x)&&(f.e=0),this._pt=f,f},kg=function(e,t,n,r,a,l,c,f,h,p){vn(r)&&(r=r(a||0,e,l));var g=e[t],_=n!=="get"?n:vn(g)?h?e[t.indexOf("set")||!vn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](h):e[t]():g,m=vn(g)?h?Ew:gS:Bg,E;if(Wn(r)&&(~r.indexOf("random(")&&(r=Vu(r)),r.charAt(1)==="="&&(E=il(_,r)+(li(_)||0),(E||E===0)&&(r=E))),!p||_!==r||Em)return!isNaN(_*r)&&r!==""?(E=new Fi(this._pt,e,t,+_||0,r-(_||0),typeof g=="boolean"?Tw:_S,0,m),h&&(E.fp=h),c&&E.modifier(c,this,e),this._pt=E):(!g&&!(t in e)&&Dg(t,r),vw.call(this,e,t,_,r,m,f||er.stringFilter,h))},xw=function(e,t,n,r,a){if(vn(e)&&(e=Pu(e,a,t,n,r)),!Qr(e)||e.style&&e.nodeType||ci(e)||zy(e))return Wn(e)?Pu(e,a,t,n,r):e;var l={},c;for(c in e)l[c]=Pu(e[c],a,t,n,r);return l},pS=function(e,t,n,r,a,l){var c,f,h,p;if($i[e]&&(c=new $i[e]).init(a,c.rawVars?t[e]:xw(t[e],r,a,l,n),n,r,l)!==!1&&(n._pt=f=new Fi(n._pt,a,e,0,1,c.render,c,0,c.priority),n!==el))for(h=n._ptLookup[n._targets.indexOf(a)],p=c._props.length;p--;)h[c._props[p]]=f;return c},no,Em,zg=function o(e,t,n){var r=e.vars,a=r.ease,l=r.startAt,c=r.immediateRender,f=r.lazy,h=r.onUpdate,p=r.runBackwards,g=r.yoyoEase,_=r.keyframes,m=r.autoRevert,E=e._dur,S=e._startAt,y=e._targets,x=e.parent,P=x&&x.data==="nested"?x.vars.targets:y,R=e._overwrite==="auto"&&!bg,T=e.timeline,F=r.easeReverse||g,U,N,k,b,A,H,X,K,se,ce,ee,J,V;if(T&&(!_||!a)&&(a="none"),e._ease=ea(a,zu.ease),e._rEase=F&&(ea(F)||e._ease),e._from=!T&&!!r.runBackwards,e._from&&(e.ratio=1),!T||_&&!r.stagger){if(K=y[0]?Qo(y[0]).harness:0,J=K&&r[K.prop],U=cd(r,Ig),S&&(S._zTime<0&&S.progress(1),t<0&&p&&c&&!m?S.render(-1,!0):S.revert(p&&E?Yf:XE),S._lazy=0),l){if(mo(e._startAt=bn.set(y,nr({data:"isStart",overwrite:!1,parent:x,immediateRender:!0,lazy:!S&&Ii(f),startAt:null,delay:0,onUpdate:h&&function(){return Qi(e,"onUpdate")},stagger:0},l))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Kn||!c&&!m)&&e._startAt.revert(Yf),c&&E&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(p&&E&&!S){if(t&&(c=!1),k=nr({overwrite:!1,data:"isFromStart",lazy:c&&!S&&Ii(f),immediateRender:c,stagger:0,parent:x},U),J&&(k[K.prop]=J),mo(e._startAt=bn.set(y,k)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Kn?e._startAt.revert(Yf):e._startAt.render(-1,!0)),e._zTime=t,!c)o(e._startAt,en,en);else if(!t)return}for(e._pt=e._ptCache=0,f=E&&Ii(f)||f&&!E,N=0;N<y.length;N++){if(A=y[N],X=A._gsap||Fg(y)[N]._gsap,e._ptLookup[N]=ce={},vm[X.id]&&ao.length&&ud(),ee=P===y?N:P.indexOf(A),K&&(se=new K).init(A,J||U,e,ee,P)!==!1&&(e._pt=b=new Fi(e._pt,A,se.name,0,1,se.render,se,0,se.priority),se._props.forEach(function(le){ce[le]=b}),se.priority&&(H=1)),!K||J)for(k in U)$i[k]&&(se=pS(k,U,e,ee,A,P))?se.priority&&(H=1):ce[k]=b=kg.call(e,A,k,"get",U[k],ee,P,0,r.stringFilter);e._op&&e._op[N]&&e.kill(A,e._op[N]),R&&e._pt&&(no=e,mn.killTweensOf(A,ce,e.globalTime(t)),V=!e.parent,no=0),e._pt&&f&&(vm[X.id]=1)}H&&xS(e),e._onInit&&e._onInit(e)}e._onUpdate=h,e._initted=(!e._op||e._pt)&&!V,_&&t<=0&&T.render(_r,!0,!0)},yw=function(e,t,n,r,a,l,c,f){var h=(e._pt&&e._ptCache||(e._ptCache={}))[t],p,g,_,m;if(!h)for(h=e._ptCache[t]=[],_=e._ptLookup,m=e._targets.length;m--;){if(p=_[m][t],p&&p.d&&p.d._pt)for(p=p.d._pt;p&&p.p!==t&&p.fp!==t;)p=p._next;if(!p)return Em=1,e.vars[t]="+=0",zg(e,c),Em=0,f?Bu(t+" not eligible for reset. Try splitting into individual properties"):1;h.push(p)}for(m=h.length;m--;)g=h[m],p=g._pt||g,p.s=(r||r===0)&&!a?r:p.s+(r||0)+l*p.c,p.c=n-p.s,g.e&&(g.e=Mn(n)+li(g.e)),g.b&&(g.b=p.s+li(g.b))},Sw=function(e,t){var n=e[0]?Qo(e[0]).harness:0,r=n&&n.aliases,a,l,c,f;if(!r)return t;a=pl({},t);for(l in r)if(l in a)for(f=r[l].split(","),c=f.length;c--;)a[f[c]]=a[l];return a},Mw=function(e,t,n,r){var a=t.ease||r||"power1.inOut",l,c;if(ci(t))c=n[e]||(n[e]=[]),t.forEach(function(f,h){return c.push({t:h/(t.length-1)*100,v:f,e:a})});else for(l in t)c=n[l]||(n[l]=[]),l==="ease"||c.push({t:parseFloat(e),v:t[l],e:a})},Pu=function(e,t,n,r,a){return vn(e)?e.call(t,n,r,a):Wn(e)&&~e.indexOf("random(")?Vu(e):e},hd=Ug+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",mS={};Ui(hd+",id,stagger,delay,duration,paused,scrollTrigger",function(o){return mS[o]=1});hd=hd.split(",");var bn=(function(o){Oy(e,o);function e(n,r,a,l){var c;typeof r=="number"&&(a.duration=r,r=a,a=null),c=o.call(this,l?r:Ru(r))||this;var f=c.vars,h=f.duration,p=f.delay,g=f.immediateRender,_=f.stagger,m=f.overwrite,E=f.keyframes,S=f.defaults,y=f.scrollTrigger,x=r.parent||mn,P=(ci(n)||zy(n)?Ts(n[0]):"length"in r)?[n]:vr(n),R,T,F,U,N,k,b,A;if(c._targets=P.length?Fg(P):Bu("GSAP target "+n+" not found. https://gsap.com",!er.nullTargetWarn)||[],c._ptLookup=[],c._overwrite=m,E||_||lf(h)||lf(p)){r=c.vars;var H=r.easeReverse||r.yoyoEase;if(R=c.timeline=new Li({data:"nested",defaults:S||{},targets:x&&x.data==="nested"?x.vars.targets:P}),R.kill(),R.parent=R._dp=gs(c),R._start=0,_||lf(h)||lf(p)){if(U=P.length,b=_&&nS(_),Qr(_))for(N in _)~hd.indexOf(N)&&(A||(A={}),A[N]=_[N]);for(T=0;T<U;T++)F=cd(r,mS),F.stagger=0,H&&(F.easeReverse=H),A&&pl(F,A),k=P[T],F.duration=+Pu(h,gs(c),T,k,P),F.delay=(+Pu(p,gs(c),T,k,P)||0)-c._delay,!_&&U===1&&F.delay&&(c._delay=p=F.delay,c._start+=p,F.delay=0),R.to(k,F,b?b(T,k,P):0),R._ease=zt.none;R.duration()?h=p=0:c.timeline=0}else if(E){Ru(nr(R.vars.defaults,{ease:"none"})),R._ease=ea(E.ease||r.ease||"none");var X=0,K,se,ce;if(ci(E))E.forEach(function(ee){return R.to(P,ee,">")}),R.duration();else{F={};for(N in E)N==="ease"||N==="easeEach"||Mw(N,E[N],F,E.easeEach);for(N in F)for(K=F[N].sort(function(ee,J){return ee.t-J.t}),X=0,T=0;T<K.length;T++)se=K[T],ce={ease:se.e,duration:(se.t-(T?K[T-1].t:0))/100*h},ce[N]=se.v,R.to(P,ce,X),X+=ce.duration;R.duration()<h&&R.to({},{duration:h-R.duration()})}}h||c.duration(h=R.duration())}else c.timeline=0;return m===!0&&!bg&&(no=gs(c),mn.killTweensOf(P),no=0),Yr(x,gs(c),a),r.reversed&&c.reverse(),r.paused&&c.paused(!0),(g||!h&&!E&&c._start===pn(x._time)&&Ii(g)&&QE(gs(c))&&x.data!=="nested")&&(c._tTime=-en,c.render(Math.max(0,-p)||0)),y&&Qy(gs(c),y),c}var t=e.prototype;return t.render=function(r,a,l){var c=this._time,f=this._tDur,h=this._dur,p=r<0,g=r>f-en&&!p?f:r<en?0:r,_,m,E,S,y,x,P,R;if(!h)ew(this,r,a,l);else if(g!==this._tTime||!r||l||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==p||this._lazy){if(_=g,R=this.timeline,this._repeat){if(S=h+this._rDelay,this._repeat<-1&&p)return this.totalTime(S*100+r,a,l);if(_=pn(g%S),g===f?(E=this._repeat,_=h):(y=pn(g/S),E=~~y,E&&E===y?(_=h,E--):_>h&&(_=h)),x=this._yoyo&&E&1,x&&(_=h-_),y=ml(this._tTime,S),_===c&&!l&&this._initted&&E===y)return this._tTime=g,this;E!==y&&this.vars.repeatRefresh&&!x&&!this._lock&&_!==S&&this._initted&&(this._lock=l=1,this.render(pn(S*E),!0).invalidate()._lock=0)}if(!this._initted){if(Jy(this,p?r:_,l,a,g))return this._tTime=0,this;if(c!==this._time&&!(l&&this.vars.repeatRefresh&&E!==y))return this;if(h!==this._dur)return this.render(r,a,l)}if(this._rEase){var T=_<c;if(T!==this._inv){var F=T?c:h-c;this._inv=T,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=c,this._invRecip=F?(T?-1:1)/F:0,this._invScale=T?-this.ratio:1-this.ratio,this._invEase=T?this._rEase:this._ease}this.ratio=P=this._invRatio+this._invScale*this._invEase((_-this._invTime)*this._invRecip)}else this.ratio=P=this._ease(_/h);if(this._from&&(this.ratio=P=1-P),this._tTime=g,this._time=_,!this._act&&this._ts&&(this._act=1,this._lazy=0),!c&&g&&!a&&!y&&(Qi(this,"onStart"),this._tTime!==g))return this;for(m=this._pt;m;)m.r(P,m.d),m=m._next;R&&R.render(r<0?r:R._dur*R._ease(_/this._dur),a,l)||this._startAt&&(this._zTime=r),this._onUpdate&&!a&&(p&&xm(this,r,a,l),Qi(this,"onUpdate")),this._repeat&&E!==y&&this.vars.onRepeat&&!a&&this.parent&&Qi(this,"onRepeat"),(g===this._tDur||!g)&&this._tTime===g&&(p&&!this._onUpdate&&xm(this,r,!0,!0),(r||!h)&&(g===this._tDur&&this._ts>0||!g&&this._ts<0)&&mo(this,1),!a&&!(p&&!c)&&(g||c||x)&&(Qi(this,g===f?"onComplete":"onReverseComplete",!0),this._prom&&!(g<f&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),o.prototype.invalidate.call(this,r)},t.resetTo=function(r,a,l,c,f){Gu||Zi.wake(),this._ts||this.play();var h=Math.min(this._dur,(this._dp._time-this._start)*this._ts),p;return this._initted||zg(this,h),p=this._ease(h/this._dur),yw(this,r,a,l,c,p,h,f)?this.resetTo(r,a,l,c,1):(Cd(this,0),this.parent||Ky(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,a){if(a===void 0&&(a="all"),!r&&(!a||a==="all"))return this._lazy=this._pt=0,this.parent?vu(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Kn),this;if(this.timeline){var l=this.timeline.totalDuration();return this.timeline.killTweensOf(r,a,no&&no.vars.overwrite!==!0)._first||vu(this),this.parent&&l!==this.timeline.totalDuration()&&gl(this,this._dur*this.timeline._tDur/l,0,1),this}var c=this._targets,f=r?vr(r):c,h=this._ptLookup,p=this._pt,g,_,m,E,S,y,x;if((!a||a==="all")&&KE(c,f))return a==="all"&&(this._pt=0),vu(this);for(g=this._op=this._op||[],a!=="all"&&(Wn(a)&&(S={},Ui(a,function(P){return S[P]=1}),a=S),a=Sw(c,a)),x=c.length;x--;)if(~f.indexOf(c[x])){_=h[x],a==="all"?(g[x]=a,E=_,m={}):(m=g[x]=g[x]||{},E=a);for(S in E)y=_&&_[S],y&&((!("kill"in y.d)||y.d.kill(S)===!0)&&Td(this,y,"_pt"),delete _[S]),m!=="all"&&(m[S]=1)}return this._initted&&!this._pt&&p&&vu(this),this},e.to=function(r,a){return new e(r,a,arguments[2])},e.from=function(r,a){return bu(1,arguments)},e.delayedCall=function(r,a,l,c){return new e(a,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:a,onReverseComplete:a,onCompleteParams:l,onReverseCompleteParams:l,callbackScope:c})},e.fromTo=function(r,a,l){return bu(2,arguments)},e.set=function(r,a){return a.duration=0,a.repeatDelay||(a.repeat=0),new e(r,a)},e.killTweensOf=function(r,a,l){return mn.killTweensOf(r,a,l)},e})(Wu);nr(bn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ui("staggerTo,staggerFrom,staggerFromTo",function(o){bn[o]=function(){var e=new Li,t=ym.call(arguments,0);return t.splice(o==="staggerFromTo"?5:4,0,0),e[o].apply(e,t)}});var Bg=function(e,t,n){return e[t]=n},gS=function(e,t,n){return e[t](n)},Ew=function(e,t,n,r){return e[t](r.fp,n)},ww=function(e,t,n){return e.setAttribute(t,n)},Hg=function(e,t){return vn(e[t])?gS:Pg(e[t])&&e.setAttribute?ww:Bg},_S=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Tw=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},vS=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Vg=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Aw=function(e,t,n,r){for(var a=this._pt,l;a;)l=a._next,a.p===r&&a.modifier(e,t,n),a=l},Cw=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Td(this,t,"_pt"):t.dep||(n=1),t=r;return!n},Rw=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},xS=function(e){for(var t=e._pt,n,r,a,l;t;){for(n=t._next,r=a;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:l)?t._prev._next=t:a=t,(t._next=r)?r._prev=t:l=t,t=n}e._pt=a},Fi=(function(){function o(t,n,r,a,l,c,f,h,p){this.t=n,this.s=a,this.c=l,this.p=r,this.r=c||_S,this.d=f||this,this.set=h||Bg,this.pr=p||0,this._next=t,t&&(t._prev=this)}var e=o.prototype;return e.modifier=function(n,r,a){this.mSet=this.mSet||this.set,this.set=Rw,this.m=n,this.mt=a,this.tween=r},o})();Ui(Ug+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(o){return Ig[o]=1});tr.TweenMax=tr.TweenLite=bn;tr.TimelineLite=tr.TimelineMax=Li;mn=new Li({sortChildren:!1,defaults:zu,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});er.stringFilter=fS;var ta=[],$f={},bw=[],Zv=0,Pw=0,Sp=function(e){return($f[e]||bw).map(function(t){return t()})},ju=function(){var e=Date.now(),t=[];e-Zv>2&&(Sp("matchMediaInit"),ta.forEach(function(n){var r=n.queries,a=n.conditions,l,c,f,h;for(c in r)l=Wr.matchMedia(r[c]).matches,l&&(f=1),l!==a[c]&&(a[c]=l,h=1);h&&(n.revert(),f&&t.push(n))}),Sp("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),Zv=e,Sp("matchMedia"))},yS=(function(){function o(t,n){this.selector=n&&Sm(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Pw++,t&&this.add(t)}var e=o.prototype;return e.add=function(n,r,a){vn(n)&&(a=r,r=n,n=vn);var l=this,c=function(){var h=fn,p=l.selector,g;return h&&h!==l&&h.data.push(l),a&&(l.selector=Sm(a)),fn=l,g=r.apply(l,arguments),vn(g)&&l._r.push(g),fn=h,l.selector=p,l.isReverted=!1,g};return l.last=c,n===vn?c(l,function(f){return l.add(null,f)}):n?l[n]=c:c},e.ignore=function(n){var r=fn;fn=null,n(this),fn=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof o?n.push.apply(n,r.getTweens()):r instanceof bn&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var a=this;if(n?(function(){for(var c=a.getTweens(),f=a.data.length,h;f--;)h=a.data[f],h.data==="isFlip"&&(h.revert(),h.getChildren(!0,!0,!1).forEach(function(p){return c.splice(c.indexOf(p),1)}));for(c.map(function(p){return{g:p._dur||p._delay||p._sat&&!p._sat.vars.immediateRender?p.globalTime(0):-1/0,t:p}}).sort(function(p,g){return g.g-p.g||-1/0}).forEach(function(p){return p.t.revert(n)}),f=a.data.length;f--;)h=a.data[f],h instanceof Li?h.data!=="nested"&&(h.scrollTrigger&&h.scrollTrigger.revert(),h.kill()):!(h instanceof bn)&&h.revert&&h.revert(n);a._r.forEach(function(p){return p(n,a)}),a.isReverted=!0})():this.data.forEach(function(c){return c.kill&&c.kill()}),this.clear(),r){for(var l=ta.length;l--;)ta[l].id===this.id&&ta.splice(l,1);this._mqs&&this._mqs.forEach(function(c){return c.removeListener?c.removeListener(ju):c.removeEventListener("change",ju)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},o})(),Nw=(function(){function o(t){this.contexts=[],this.scope=t,fn&&fn.data.push(this)}var e=o.prototype;return e.add=function(n,r,a){Qr(n)||(n={matches:n});var l=new yS(0,a||this.scope),c=l.conditions={},f,h,p;fn&&!l.selector&&(l.selector=fn.selector),this.contexts.push(l),r=l.add("onMatch",r),l.queries=n;for(h in n)h==="all"?p=1:(f=Wr.matchMedia(n[h]),f&&(ta.indexOf(l)<0&&ta.push(l),(c[h]=f.matches)&&(p=1),f.addListener?f.addListener(ju):f.addEventListener("change",ju),(l._mqs||(l._mqs=[])).push(f)));return p&&r(l,function(g){return l.add(null,g)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},o})(),pd={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return lS(r)})},timeline:function(e){return new Li(e)},getTweensOf:function(e,t){return mn.getTweensOf(e,t)},getProperty:function(e,t,n,r){Wn(e)&&(e=vr(e)[0]);var a=Qo(e||{}).get,l=n?$y:qy;return n==="native"&&(n=""),e&&(t?l(($i[t]&&$i[t].get||a)(e,t,n,r)):function(c,f,h){return l(($i[c]&&$i[c].get||a)(e,c,f,h))})},quickSetter:function(e,t,n){if(e=vr(e),e.length>1){var r=e.map(function(p){return Bi.quickSetter(p,t,n)}),a=r.length;return function(p){for(var g=a;g--;)r[g](p)}}e=e[0]||{};var l=$i[t],c=Qo(e),f=c.harness&&(c.harness.aliases||{})[t]||t,h=l?function(p){var g=new l;el._pt=0,g.init(e,n?p+n:p,el,0,[e]),g.render(1,g),el._pt&&Vg(1,el)}:c.set(e,f);return l?h:function(p){return h(e,f,n?p+n:p,c,1)}},quickTo:function(e,t,n){var r,a=Bi.to(e,nr((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),l=function(f,h,p){return a.resetTo(t,f,h,p)};return l.tween=a,l},isTweening:function(e){return mn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ea(e.ease,zu.ease)),Xv(zu,e||{})},config:function(e){return Xv(er,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,a=e.defaults,l=e.extendTimeline;(r||"").split(",").forEach(function(c){return c&&!$i[c]&&!tr[c]&&Bu(t+" effect requires "+c+" plugin.")}),_p[t]=function(c,f,h){return n(vr(c),nr(f||{},a),h)},l&&(Li.prototype[t]=function(c,f,h){return this.add(_p[t](c,Qr(f)?f:(h=f)&&{},this),h)})},registerEase:function(e,t){zt[e]=ea(t)},parseEase:function(e,t){return arguments.length?ea(e,t):zt},getById:function(e){return mn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Li(e),r,a;for(n.smoothChildTiming=Ii(e.smoothChildTiming),mn.remove(n),n._dp=0,n._time=n._tTime=mn._time,r=mn._first;r;)a=r._next,(t||!(!r._dur&&r instanceof bn&&r.vars.onComplete===r._targets[0]))&&Yr(n,r,r._start-r._delay),r=a;return Yr(mn,n,0),n},context:function(e,t){return e?new yS(e,t):fn},matchMedia:function(e){return new Nw(e)},matchMediaRefresh:function(){return ta.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||ju()},addEventListener:function(e,t){var n=$f[e]||($f[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=$f[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:lw,wrapYoyo:uw,distribute:nS,random:rS,snap:iS,normalize:aw,getUnit:li,clamp:iw,splitColor:uS,toArray:vr,selector:Sm,mapRange:oS,pipe:sw,unitize:ow,interpolate:cw,shuffle:tS},install:Gy,effects:_p,ticker:Zi,updateRoot:Li.updateRoot,plugins:$i,globalTimeline:mn,core:{PropTween:Fi,globals:Wy,Tween:bn,Timeline:Li,Animation:Wu,getCache:Qo,_removeLinkedListItem:Td,reverting:function(){return Kn},context:function(e){return e&&fn&&(fn.data.push(e),e._ctx=fn),fn},suppressOverwrites:function(e){return bg=e}}};Ui("to,from,fromTo,delayedCall,set,killTweensOf",function(o){return pd[o]=bn[o]});Zi.add(Li.updateRoot);el=pd.to({},{duration:0});var Lw=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Dw=function(e,t){var n=e._targets,r,a,l;for(r in t)for(a=n.length;a--;)l=e._ptLookup[a][r],l&&(l=l.d)&&(l._pt&&(l=Lw(l,r)),l&&l.modifier&&l.modifier(t[r],e,n[a],r))},Mp=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,a,l){l._onInit=function(c){var f,h;if(Wn(a)&&(f={},Ui(a,function(p){return f[p]=1}),a=f),t){f={};for(h in a)f[h]=t(a[h]);a=f}Dw(c,a)}}}},Bi=pd.registerPlugin({name:"attr",init:function(e,t,n,r,a){var l,c,f;this.tween=n;for(l in t)f=e.getAttribute(l)||"",c=this.add(e,"setAttribute",(f||0)+"",t[l],r,a,0,0,l),c.op=l,c.b=f,this._props.push(l)},render:function(e,t){for(var n=t._pt;n;)Kn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Mp("roundProps",Mm),Mp("modifiers"),Mp("snap",iS))||pd;bn.version=Li.version=Bi.version="3.15.1";Vy=1;Ng()&&_l();zt.Power0;zt.Power1;zt.Power2;zt.Power3;zt.Power4;zt.Linear;zt.Quad;zt.Cubic;zt.Quart;zt.Quint;zt.Strong;zt.Elastic;zt.Back;zt.SteppedEase;zt.Bounce;zt.Sine;zt.Expo;zt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Qv,io,rl,Gg,qo,Jv,Wg,Iw=function(){return typeof window<"u"},As={},Vo=180/Math.PI,sl=Math.PI/180,Da=Math.atan2,ex=1e8,jg=/([A-Z])/g,Uw=/(left|right|width|margin|padding|x)/i,Fw=/[\s,\(]\S/,qr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},wm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Ow=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},kw=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},zw=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Bw=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},SS=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},MS=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Hw=function(e,t,n){return e.style[t]=n},Vw=function(e,t,n){return e.style.setProperty(t,n)},Gw=function(e,t,n){return e._gsap[t]=n},Ww=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},jw=function(e,t,n,r,a){var l=e._gsap;l.scaleX=l.scaleY=n,l.renderTransform(a,l)},Xw=function(e,t,n,r,a){var l=e._gsap;l[t]=n,l.renderTransform(a,l)},gn="transform",Oi=gn+"Origin",Yw=function o(e,t){var n=this,r=this.target,a=r.style,l=r._gsap;if(e in As&&a){if(this.tfm=this.tfm||{},e!=="transform")e=qr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(c){return n.tfm[c]=_s(r,c)}):this.tfm[e]=l.x?l[e]:_s(r,e),e===Oi&&(this.tfm.zOrigin=l.zOrigin);else return qr.transform.split(",").forEach(function(c){return o.call(n,c,t)});if(this.props.indexOf(gn)>=0)return;l.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Oi,t,"")),e=gn}(a||t)&&this.props.push(e,t,a[e])},ES=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},qw=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,a,l;for(a=0;a<e.length;a+=3)e[a+1]?e[a+1]===2?t[e[a]](e[a+2]):t[e[a]]=e[a+2]:e[a+2]?n[e[a]]=e[a+2]:n.removeProperty(e[a].substr(0,2)==="--"?e[a]:e[a].replace(jg,"-$1").toLowerCase());if(this.tfm){for(l in this.tfm)r[l]=this.tfm[l];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),a=Wg(),(!a||!a.isStart)&&!n[gn]&&(ES(n),r.zOrigin&&n[Oi]&&(n[Oi]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},wS=function(e,t){var n={target:e,props:[],revert:qw,save:Yw};return e._gsap||Bi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},TS,Tm=function(e,t){var n=io.createElementNS?io.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):io.createElement(e);return n&&n.style?n:io.createElement(e)},Ji=function o(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(jg,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&o(e,vl(t)||t,1)||""},tx="O,Moz,ms,Ms,Webkit".split(","),vl=function(e,t,n){var r=t||qo,a=r.style,l=5;if(e in a&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);l--&&!(tx[l]+e in a););return l<0?null:(l===3?"ms":l>=0?tx[l]:"")+e},Am=function(){Iw()&&window.document&&(Qv=window,io=Qv.document,rl=io.documentElement,qo=Tm("div")||{style:{}},Tm("div"),gn=vl(gn),Oi=gn+"Origin",qo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",TS=!!vl("perspective"),Wg=Bi.core.reverting,Gg=1)},nx=function(e){var t=e.ownerSVGElement,n=Tm("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),a;r.style.display="block",n.appendChild(r),rl.appendChild(n);try{a=r.getBBox()}catch{}return n.removeChild(r),rl.removeChild(n),a},ix=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},AS=function(e){var t,n;try{t=e.getBBox()}catch{t=nx(e),n=1}return t&&(t.width||t.height)||n||(t=nx(e)),t&&!t.width&&!t.x&&!t.y?{x:+ix(e,["x","cx","x1"])||0,y:+ix(e,["y","cy","y1"])||0,width:0,height:0}:t},CS=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&AS(e))},go=function(e,t){if(t){var n=e.style,r;t in As&&t!==Oi&&(t=gn),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(jg,"-$1").toLowerCase())):n.removeAttribute(t)}},ro=function(e,t,n,r,a,l){var c=new Fi(e._pt,t,n,0,1,l?MS:SS);return e._pt=c,c.b=r,c.e=a,e._props.push(n),c},rx={deg:1,rad:1,turn:1},$w={grid:1,flex:1},_o=function o(e,t,n,r){var a=parseFloat(n)||0,l=(n+"").trim().substr((a+"").length)||"px",c=qo.style,f=Uw.test(t),h=e.tagName.toLowerCase()==="svg",p=(h?"client":"offset")+(f?"Width":"Height"),g=100,_=r==="px",m=r==="%",E,S,y,x;if(r===l||!a||rx[r]||rx[l])return a;if(l!=="px"&&!_&&(a=o(e,t,n,"px")),x=e.getCTM&&CS(e),(m||l==="%")&&(As[t]||~t.indexOf("adius")))return E=x?e.getBBox()[f?"width":"height"]:e[p],Mn(m?a/E*g:a/100*E);if(c[f?"width":"height"]=g+(_?l:r),S=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!h?e:e.parentNode,x&&(S=(e.ownerSVGElement||{}).parentNode),(!S||S===io||!S.appendChild)&&(S=io.body),y=S._gsap,y&&m&&y.width&&f&&y.time===Zi.time&&!y.uncache)return Mn(a/y.width*g);if(m&&(t==="height"||t==="width")){var P=e.style[t];e.style[t]=g+r,E=e[p],P?e.style[t]=P:go(e,t)}else(m||l==="%")&&!$w[Ji(S,"display")]&&(c.position=Ji(e,"position")),S===e&&(c.position="static"),S.appendChild(qo),E=qo[p],S.removeChild(qo),c.position="absolute";return f&&m&&(y=Qo(S),y.time=Zi.time,y.width=S[p]),Mn(_?E*a/g:E&&a?g/E*a:0)},_s=function(e,t,n,r){var a;return Gg||Am(),t in qr&&t!=="transform"&&(t=qr[t],~t.indexOf(",")&&(t=t.split(",")[0])),As[t]&&t!=="transform"?(a=Yu(e,r),a=t!=="transformOrigin"?a[t]:a.svg?a.origin:gd(Ji(e,Oi))+" "+a.zOrigin+"px"):(a=e.style[t],(!a||a==="auto"||r||~(a+"").indexOf("calc("))&&(a=md[t]&&md[t](e,t,n)||Ji(e,t)||Xy(e,t)||(t==="opacity"?1:0))),n&&!~(a+"").trim().indexOf(" ")?_o(e,t,a,n)+n:a},Kw=function(e,t,n,r){if(!n||n==="none"){var a=vl(t,e,1),l=a&&Ji(e,a,1);l&&l!==n?(t=a,n=l):t==="borderColor"&&(n=Ji(e,"borderTopColor"))}var c=new Fi(this._pt,e.style,t,0,1,vS),f=0,h=0,p,g,_,m,E,S,y,x,P,R,T,F;if(c.b=n,c.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=Ji(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(S=e.style[t],e.style[t]=r,r=Ji(e,t)||r,S?e.style[t]=S:go(e,t)),p=[n,r],fS(p),n=p[0],r=p[1],_=n.match(Ja)||[],F=r.match(Ja)||[],F.length){for(;g=Ja.exec(r);)y=g[0],P=r.substring(f,g.index),E?E=(E+1)%5:(P.substr(-5)==="rgba("||P.substr(-5)==="hsla(")&&(E=1),y!==(S=_[h++]||"")&&(m=parseFloat(S)||0,T=S.substr((m+"").length),y.charAt(1)==="="&&(y=il(m,y)+T),x=parseFloat(y),R=y.substr((x+"").length),f=Ja.lastIndex-R.length,R||(R=R||er.units[t]||T,f===r.length&&(r+=R,c.e+=R)),T!==R&&(m=_o(e,t,S,R)||0),c._pt={_next:c._pt,p:P||h===1?P:",",s:m,c:x-m,m:E&&E<4||t==="zIndex"?Math.round:0});c.c=f<r.length?r.substring(f,r.length):""}else c.r=t==="display"&&r==="none"?MS:SS;return Hy.test(r)&&(c.e=0),this._pt=c,c},sx={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Zw=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=sx[n]||n,t[1]=sx[r]||r,t.join(" ")},Qw=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,a=t.u,l=n._gsap,c,f,h;if(a==="all"||a===!0)r.cssText="",f=1;else for(a=a.split(","),h=a.length;--h>-1;)c=a[h],As[c]&&(f=1,c=c==="transformOrigin"?Oi:gn),go(n,c);f&&(go(n,gn),l&&(l.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Yu(n,1),l.uncache=1,ES(r)))}},md={clearProps:function(e,t,n,r,a){if(a.data!=="isFromStart"){var l=e._pt=new Fi(e._pt,t,n,0,0,Qw);return l.u=r,l.pr=-10,l.tween=a,e._props.push(n),1}}},Xu=[1,0,0,1,0,0],RS={},bS=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},ox=function(e){var t=Ji(e,gn);return bS(t)?Xu:t.substr(7).match(By).map(Mn)},Xg=function(e,t){var n=e._gsap||Qo(e),r=e.style,a=ox(e),l,c,f,h;return n.svg&&e.getAttribute("transform")?(f=e.transform.baseVal.consolidate().matrix,a=[f.a,f.b,f.c,f.d,f.e,f.f],a.join(",")==="1,0,0,1,0,0"?Xu:a):(a===Xu&&!e.offsetParent&&e!==rl&&!n.svg&&(f=r.display,r.display="block",l=e.parentNode,(!l||!e.offsetParent&&!e.getBoundingClientRect().width)&&(h=1,c=e.nextElementSibling,rl.appendChild(e)),a=ox(e),f?r.display=f:go(e,"display"),h&&(c?l.insertBefore(e,c):l?l.appendChild(e):rl.removeChild(e))),t&&a.length>6?[a[0],a[1],a[4],a[5],a[12],a[13]]:a)},Cm=function(e,t,n,r,a,l){var c=e._gsap,f=a||Xg(e,!0),h=c.xOrigin||0,p=c.yOrigin||0,g=c.xOffset||0,_=c.yOffset||0,m=f[0],E=f[1],S=f[2],y=f[3],x=f[4],P=f[5],R=t.split(" "),T=parseFloat(R[0])||0,F=parseFloat(R[1])||0,U,N,k,b;n?f!==Xu&&(N=m*y-E*S)&&(k=T*(y/N)+F*(-S/N)+(S*P-y*x)/N,b=T*(-E/N)+F*(m/N)-(m*P-E*x)/N,T=k,F=b):(U=AS(e),T=U.x+(~R[0].indexOf("%")?T/100*U.width:T),F=U.y+(~(R[1]||R[0]).indexOf("%")?F/100*U.height:F)),r||r!==!1&&c.smooth?(x=T-h,P=F-p,c.xOffset=g+(x*m+P*S)-x,c.yOffset=_+(x*E+P*y)-P):c.xOffset=c.yOffset=0,c.xOrigin=T,c.yOrigin=F,c.smooth=!!r,c.origin=t,c.originIsAbsolute=!!n,e.style[Oi]="0px 0px",l&&(ro(l,c,"xOrigin",h,T),ro(l,c,"yOrigin",p,F),ro(l,c,"xOffset",g,c.xOffset),ro(l,c,"yOffset",_,c.yOffset)),e.setAttribute("data-svg-origin",T+" "+F)},Yu=function(e,t){var n=e._gsap||new hS(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,a=n.scaleX<0,l="px",c="deg",f=getComputedStyle(e),h=Ji(e,Oi)||"0",p,g,_,m,E,S,y,x,P,R,T,F,U,N,k,b,A,H,X,K,se,ce,ee,J,V,le,I,z,oe,Ue,Q,me;return p=g=_=S=y=x=P=R=T=0,m=E=1,n.svg=!!(e.getCTM&&CS(e)),f.translate&&((f.translate!=="none"||f.scale!=="none"||f.rotate!=="none")&&(r[gn]=(f.translate!=="none"?"translate3d("+(f.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(f.rotate!=="none"?"rotate("+f.rotate+") ":"")+(f.scale!=="none"?"scale("+f.scale.split(" ").join(",")+") ":"")+(f[gn]!=="none"?f[gn]:"")),r.scale=r.rotate=r.translate="none"),N=Xg(e,n.svg),n.svg&&(n.uncache?(V=e.getBBox(),h=n.xOrigin-V.x+"px "+(n.yOrigin-V.y)+"px",J=""):J=!t&&e.getAttribute("data-svg-origin"),Cm(e,J||h,!!J||n.originIsAbsolute,n.smooth!==!1,N)),F=n.xOrigin||0,U=n.yOrigin||0,N!==Xu&&(H=N[0],X=N[1],K=N[2],se=N[3],p=ce=N[4],g=ee=N[5],N.length===6?(m=Math.sqrt(H*H+X*X),E=Math.sqrt(se*se+K*K),S=H||X?Da(X,H)*Vo:0,P=K||se?Da(K,se)*Vo+S:0,P&&(E*=Math.abs(Math.cos(P*sl))),n.svg&&(p-=F-(F*H+U*K),g-=U-(F*X+U*se))):(me=N[6],Ue=N[7],I=N[8],z=N[9],oe=N[10],Q=N[11],p=N[12],g=N[13],_=N[14],k=Da(me,oe),y=k*Vo,k&&(b=Math.cos(-k),A=Math.sin(-k),J=ce*b+I*A,V=ee*b+z*A,le=me*b+oe*A,I=ce*-A+I*b,z=ee*-A+z*b,oe=me*-A+oe*b,Q=Ue*-A+Q*b,ce=J,ee=V,me=le),k=Da(-K,oe),x=k*Vo,k&&(b=Math.cos(-k),A=Math.sin(-k),J=H*b-I*A,V=X*b-z*A,le=K*b-oe*A,Q=se*A+Q*b,H=J,X=V,K=le),k=Da(X,H),S=k*Vo,k&&(b=Math.cos(k),A=Math.sin(k),J=H*b+X*A,V=ce*b+ee*A,X=X*b-H*A,ee=ee*b-ce*A,H=J,ce=V),y&&Math.abs(y)+Math.abs(S)>359.9&&(y=S=0,x=180-x),m=Mn(Math.sqrt(H*H+X*X+K*K)),E=Mn(Math.sqrt(ee*ee+me*me)),k=Da(ce,ee),P=Math.abs(k)>2e-4?k*Vo:0,T=Q?1/(Q<0?-Q:Q):0),n.svg&&(J=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!bS(Ji(e,gn)),J&&e.setAttribute("transform",J))),Math.abs(P)>90&&Math.abs(P)<270&&(a?(m*=-1,P+=S<=0?180:-180,S+=S<=0?180:-180):(E*=-1,P+=P<=0?180:-180)),t=t||n.uncache,n.x=p-((n.xPercent=p&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-p)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+l,n.y=g-((n.yPercent=g&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-g)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+l,n.z=_+l,n.scaleX=Mn(m),n.scaleY=Mn(E),n.rotation=Mn(S)+c,n.rotationX=Mn(y)+c,n.rotationY=Mn(x)+c,n.skewX=P+c,n.skewY=R+c,n.transformPerspective=T+l,(n.zOrigin=parseFloat(h.split(" ")[2])||!t&&n.zOrigin||0)&&(r[Oi]=gd(h)),n.xOffset=n.yOffset=0,n.force3D=er.force3D,n.renderTransform=n.svg?eT:TS?PS:Jw,n.uncache=0,n},gd=function(e){return(e=e.split(" "))[0]+" "+e[1]},Ep=function(e,t,n){var r=li(t);return Mn(parseFloat(t)+parseFloat(_o(e,"x",n+"px",r)))+r},Jw=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,PS(e,t)},Io="0deg",cu="0px",Uo=") ",PS=function(e,t){var n=t||this,r=n.xPercent,a=n.yPercent,l=n.x,c=n.y,f=n.z,h=n.rotation,p=n.rotationY,g=n.rotationX,_=n.skewX,m=n.skewY,E=n.scaleX,S=n.scaleY,y=n.transformPerspective,x=n.force3D,P=n.target,R=n.zOrigin,T="",F=x==="auto"&&e&&e!==1||x===!0;if(R&&(g!==Io||p!==Io)){var U=parseFloat(p)*sl,N=Math.sin(U),k=Math.cos(U),b;U=parseFloat(g)*sl,b=Math.cos(U),l=Ep(P,l,N*b*-R),c=Ep(P,c,-Math.sin(U)*-R),f=Ep(P,f,k*b*-R+R)}y!==cu&&(T+="perspective("+y+Uo),(r||a)&&(T+="translate("+r+"%, "+a+"%) "),(F||l!==cu||c!==cu||f!==cu)&&(T+=f!==cu||F?"translate3d("+l+", "+c+", "+f+") ":"translate("+l+", "+c+Uo),h!==Io&&(T+="rotate("+h+Uo),p!==Io&&(T+="rotateY("+p+Uo),g!==Io&&(T+="rotateX("+g+Uo),(_!==Io||m!==Io)&&(T+="skew("+_+", "+m+Uo),(E!==1||S!==1)&&(T+="scale("+E+", "+S+Uo),P.style[gn]=T||"translate(0, 0)"},eT=function(e,t){var n=t||this,r=n.xPercent,a=n.yPercent,l=n.x,c=n.y,f=n.rotation,h=n.skewX,p=n.skewY,g=n.scaleX,_=n.scaleY,m=n.target,E=n.xOrigin,S=n.yOrigin,y=n.xOffset,x=n.yOffset,P=n.forceCSS,R=parseFloat(l),T=parseFloat(c),F,U,N,k,b;f=parseFloat(f),h=parseFloat(h),p=parseFloat(p),p&&(p=parseFloat(p),h+=p,f+=p),f||h?(f*=sl,h*=sl,F=Math.cos(f)*g,U=Math.sin(f)*g,N=Math.sin(f-h)*-_,k=Math.cos(f-h)*_,h&&(p*=sl,b=Math.tan(h-p),b=Math.sqrt(1+b*b),N*=b,k*=b,p&&(b=Math.tan(p),b=Math.sqrt(1+b*b),F*=b,U*=b)),F=Mn(F),U=Mn(U),N=Mn(N),k=Mn(k)):(F=g,k=_,U=N=0),(R&&!~(l+"").indexOf("px")||T&&!~(c+"").indexOf("px"))&&(R=_o(m,"x",l,"px"),T=_o(m,"y",c,"px")),(E||S||y||x)&&(R=Mn(R+E-(E*F+S*N)+y),T=Mn(T+S-(E*U+S*k)+x)),(r||a)&&(b=m.getBBox(),R=Mn(R+r/100*b.width),T=Mn(T+a/100*b.height)),b="matrix("+F+","+U+","+N+","+k+","+R+","+T+")",m.setAttribute("transform",b),P&&(m.style[gn]=b)},tT=function(e,t,n,r,a){var l=360,c=Wn(a),f=parseFloat(a)*(c&&~a.indexOf("rad")?Vo:1),h=f-r,p=r+h+"deg",g,_;return c&&(g=a.split("_")[1],g==="short"&&(h%=l,h!==h%(l/2)&&(h+=h<0?l:-l)),g==="cw"&&h<0?h=(h+l*ex)%l-~~(h/l)*l:g==="ccw"&&h>0&&(h=(h-l*ex)%l-~~(h/l)*l)),e._pt=_=new Fi(e._pt,t,n,r,h,Ow),_.e=p,_.u="deg",e._props.push(n),_},ax=function(e,t){for(var n in t)e[n]=t[n];return e},nT=function(e,t,n){var r=ax({},n._gsap),a="perspective,force3D,transformOrigin,svgOrigin",l=n.style,c,f,h,p,g,_,m,E;r.svg?(h=n.getAttribute("transform"),n.setAttribute("transform",""),l[gn]=t,c=Yu(n,1),go(n,gn),n.setAttribute("transform",h)):(h=getComputedStyle(n)[gn],l[gn]=t,c=Yu(n,1),l[gn]=h);for(f in As)h=r[f],p=c[f],h!==p&&a.indexOf(f)<0&&(m=li(h),E=li(p),g=m!==E?_o(n,f,h,E):parseFloat(h),_=parseFloat(p),e._pt=new Fi(e._pt,c,f,g,_-g,wm),e._pt.u=E||0,e._props.push(f));ax(c,r)};Ui("padding,margin,Width,Radius",function(o,e){var t="Top",n="Right",r="Bottom",a="Left",l=(e<3?[t,n,r,a]:[t+a,t+n,r+n,r+a]).map(function(c){return e<2?o+c:"border"+c+o});md[e>1?"border"+o:o]=function(c,f,h,p,g){var _,m;if(arguments.length<4)return _=l.map(function(E){return _s(c,E,h)}),m=_.join(" "),m.split(_[0]).length===5?_[0]:m;_=(p+"").split(" "),m={},l.forEach(function(E,S){return m[E]=_[S]=_[S]||_[(S-1)/2|0]}),c.init(f,m,g)}});var NS={name:"css",register:Am,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,a){var l=this._props,c=e.style,f=n.vars.startAt,h,p,g,_,m,E,S,y,x,P,R,T,F,U,N,k,b;Gg||Am(),this.styles=this.styles||wS(e),k=this.styles.props,this.tween=n;for(S in t)if(S!=="autoRound"&&(p=t[S],!($i[S]&&pS(S,t,n,r,e,a)))){if(m=typeof p,E=md[S],m==="function"&&(p=p.call(n,r,e,a),m=typeof p),m==="string"&&~p.indexOf("random(")&&(p=Vu(p)),E)E(this,e,S,p,n)&&(N=1);else if(S.substr(0,2)==="--")h=(getComputedStyle(e).getPropertyValue(S)+"").trim(),p+="",lo.lastIndex=0,lo.test(h)||(y=li(h),x=li(p),x?y!==x&&(h=_o(e,S,h,x)+x):y&&(p+=y)),this.add(c,"setProperty",h,p,r,a,0,0,S),l.push(S),k.push(S,0,c[S]);else if(m!=="undefined"){if(f&&S in f?(h=typeof f[S]=="function"?f[S].call(n,r,e,a):f[S],Wn(h)&&~h.indexOf("random(")&&(h=Vu(h)),li(h+"")||h==="auto"||(h+=er.units[S]||li(_s(e,S))||""),(h+"").charAt(1)==="="&&(h=_s(e,S))):h=_s(e,S),_=parseFloat(h),P=m==="string"&&p.charAt(1)==="="&&p.substr(0,2),P&&(p=p.substr(2)),g=parseFloat(p),S in qr&&(S==="autoAlpha"&&(_===1&&_s(e,"visibility")==="hidden"&&g&&(_=0),k.push("visibility",0,c.visibility),ro(this,c,"visibility",_?"inherit":"hidden",g?"inherit":"hidden",!g)),S!=="scale"&&S!=="transform"&&(S=qr[S],~S.indexOf(",")&&(S=S.split(",")[0]))),R=S in As,R){if(this.styles.save(S),b=p,m==="string"&&p.substring(0,6)==="var(--"){if(p=Ji(e,p.substring(4,p.indexOf(")"))),p.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=p,p=Ji(e,"perspective"),A?e.style.perspective=A:go(e,"perspective")}g=parseFloat(p)}if(T||(F=e._gsap,F.renderTransform&&!t.parseTransform||Yu(e,t.parseTransform),U=t.smoothOrigin!==!1&&F.smooth,T=this._pt=new Fi(this._pt,c,gn,0,1,F.renderTransform,F,0,-1),T.dep=1),S==="scale")this._pt=new Fi(this._pt,F,"scaleY",F.scaleY,(P?il(F.scaleY,P+g):g)-F.scaleY||0,wm),this._pt.u=0,l.push("scaleY",S),S+="X";else if(S==="transformOrigin"){k.push(Oi,0,c[Oi]),p=Zw(p),F.svg?Cm(e,p,0,U,0,this):(x=parseFloat(p.split(" ")[2])||0,x!==F.zOrigin&&ro(this,F,"zOrigin",F.zOrigin,x),ro(this,c,S,gd(h),gd(p)));continue}else if(S==="svgOrigin"){Cm(e,p,1,U,0,this);continue}else if(S in RS){tT(this,F,S,_,P?il(_,P+p):p);continue}else if(S==="smoothOrigin"){ro(this,F,"smooth",F.smooth,p);continue}else if(S==="force3D"){F[S]=p;continue}else if(S==="transform"){nT(this,p,e);continue}}else S in c||(S=vl(S)||S);if(R||(g||g===0)&&(_||_===0)&&!Fw.test(p)&&S in c)y=(h+"").substr((_+"").length),g||(g=0),x=li(p)||(S in er.units?er.units[S]:y),y!==x&&(_=_o(e,S,h,x)),this._pt=new Fi(this._pt,R?F:c,S,_,(P?il(_,P+g):g)-_,!R&&(x==="px"||S==="zIndex")&&t.autoRound!==!1?Bw:wm),this._pt.u=x||0,R&&b!==p?(this._pt.b=h,this._pt.e=b,this._pt.r=zw):y!==x&&x!=="%"&&(this._pt.b=h,this._pt.r=kw);else if(S in c)Kw.call(this,e,S,h,P?P+p:p);else if(S in e)this.add(e,S,h||e[S],P?P+p:p,r,a);else if(S!=="parseTransform"){Dg(S,p);continue}R||(S in c?k.push(S,0,c[S]):typeof e[S]=="function"?k.push(S,2,e[S]()):k.push(S,1,h||e[S])),l.push(S)}}N&&xS(this)},render:function(e,t){if(t.tween._time||!Wg())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:_s,aliases:qr,getSetter:function(e,t,n){var r=qr[t];return r&&r.indexOf(",")<0&&(t=r),t in As&&t!==Oi&&(e._gsap.x||_s(e,"x"))?n&&Jv===n?t==="scale"?Ww:Gw:(Jv=n||{})&&(t==="scale"?jw:Xw):e.style&&!Pg(e.style[t])?Hw:~t.indexOf("-")?Vw:Hg(e,t)},core:{_removeProperty:go,_getMatrix:Xg}};Bi.utils.checkPrefix=vl;Bi.core.getStyleSaver=wS;(function(o,e,t,n){var r=Ui(o+","+e+","+t,function(a){As[a]=1});Ui(e,function(a){er.units[a]="deg",RS[a]=1}),qr[r[13]]=o+","+e,Ui(n,function(a){var l=a.split(":");qr[l[1]]=r[l[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ui("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(o){er.units[o]="px"});Bi.registerPlugin(NS);var hr=Bi.registerPlugin(NS)||Bi;hr.core.Tween;function iT(o,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(o,n.key,n)}}function rT(o,e,t){return e&&iT(o.prototype,e),o}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var $n,Kf,Di,so,oo,ol,LS,Go,al,DS,Ss,Ur,IS,US=function(){return $n||typeof window<"u"&&($n=window.gsap)&&$n.registerPlugin&&$n},FS=1,tl=[],Lt=[],Zr=[],Nu=Date.now,Rm=function(e,t){return t},sT=function(){var e=al.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,Lt),r.push.apply(r,Zr),Lt=n,Zr=r,Rm=function(l,c){return t[l](c)}},uo=function(e,t){return~Zr.indexOf(e)&&Zr[Zr.indexOf(e)+1][t]},Lu=function(e){return!!~DS.indexOf(e)},mi=function(e,t,n,r,a){return e.addEventListener(t,n,{passive:r!==!1,capture:!!a})},pi=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},uf="scrollLeft",cf="scrollTop",bm=function(){return Ss&&Ss.isPressed||Lt.cache++},_d=function(e,t){var n=function r(a){if(a||a===0){FS&&Di.history.scrollRestoration!=="manual"&&(Di.history.scrollRestoration="manual");var l=Ss&&Ss.isPressed;a=r.v=Math.round(a)||(Ss&&Ss.iOS?1:0),e(a),r.cacheID=Lt.cache,l&&Rm("ss",a)}else(t||Lt.cache!==r.cacheID||Rm("ref"))&&(r.cacheID=Lt.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},yi={s:uf,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:_d(function(o){return arguments.length?Di.scrollTo(o,In.sc()):Di.pageXOffset||so[uf]||oo[uf]||ol[uf]||0})},In={s:cf,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:yi,sc:_d(function(o){return arguments.length?Di.scrollTo(yi.sc(),o):Di.pageYOffset||so[cf]||oo[cf]||ol[cf]||0})},Ni=function(e,t){return(t&&t._ctx&&t._ctx.selector||$n.utils.toArray)(e)[0]||(typeof e=="string"&&$n.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},oT=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},vo=function(e,t){var n=t.s,r=t.sc;Lu(e)&&(e=so.scrollingElement||oo);var a=Lt.indexOf(e),l=r===In.sc?1:2;!~a&&(a=Lt.push(e)-1),Lt[a+l]||mi(e,"scroll",bm);var c=Lt[a+l],f=c||(Lt[a+l]=_d(uo(e,n),!0)||(Lu(e)?r:_d(function(h){return arguments.length?e[n]=h:e[n]})));return f.target=e,c||(f.smooth=$n.getProperty(e,"scrollBehavior")==="smooth"),f},Pm=function(e,t,n){var r=e,a=e,l=Nu(),c=l,f=t||50,h=Math.max(500,f*3),p=function(E,S){var y=Nu();S||y-l>f?(a=r,r=E,c=l,l=y):n?r+=E:r=a+(E-a)/(y-c)*(l-c)},g=function(){a=r=n?0:r,c=l=0},_=function(E){var S=c,y=a,x=Nu();return(E||E===0)&&E!==r&&p(E),l===c||x-c>h?0:(r+(n?y:-y))/((n?x:l)-S)*1e3};return{update:p,reset:g,getVelocity:_}},fu=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},lx=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},OS=function(){al=$n.core.globals().ScrollTrigger,al&&al.core&&sT()},kS=function(e){return $n=e||US(),!Kf&&$n&&typeof document<"u"&&document.body&&(Di=window,so=document,oo=so.documentElement,ol=so.body,DS=[Di,so,oo,ol],$n.utils.clamp,IS=$n.core.context||function(){},Go="onpointerenter"in ol?"pointer":"mouse",LS=Tn.isTouch=Di.matchMedia&&Di.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Di||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ur=Tn.eventTypes=("ontouchstart"in oo?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in oo?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return FS=0},500),Kf=1),al||OS(),Kf};yi.op=In;Lt.cache=0;var Tn=(function(){function o(t){this.init(t)}var e=o.prototype;return e.init=function(n){Kf||kS($n)||console.warn("Please gsap.registerPlugin(Observer)"),al||OS();var r=n.tolerance,a=n.dragMinimum,l=n.type,c=n.target,f=n.lineHeight,h=n.debounce,p=n.preventDefault,g=n.onStop,_=n.onStopDelay,m=n.ignore,E=n.wheelSpeed,S=n.event,y=n.onDragStart,x=n.onDragEnd,P=n.onDrag,R=n.onPress,T=n.onRelease,F=n.onRight,U=n.onLeft,N=n.onUp,k=n.onDown,b=n.onChangeX,A=n.onChangeY,H=n.onChange,X=n.onToggleX,K=n.onToggleY,se=n.onHover,ce=n.onHoverEnd,ee=n.onMove,J=n.ignoreCheck,V=n.isNormalizer,le=n.onGestureStart,I=n.onGestureEnd,z=n.onWheel,oe=n.onEnable,Ue=n.onDisable,Q=n.onClick,me=n.scrollSpeed,he=n.capture,ge=n.allowClicks,Se=n.lockAxis,we=n.onLockAxis;this.target=c=Ni(c)||oo,this.vars=n,m&&(m=$n.utils.toArray(m)),r=r||1e-9,a=a||0,E=E||1,me=me||1,l=l||"wheel,touch,pointer",h=h!==!1,f||(f=parseFloat(Di.getComputedStyle(ol).lineHeight)||22);var Ye,_t,rt,Le,j,Dt,Qe,Z=this,je=0,Et=0,qe=n.passive||!p&&n.passive!==!1,O=vo(c,yi),L=vo(c,In),ne=O(),xe=L(),_e=~l.indexOf("touch")&&!~l.indexOf("pointer")&&Ur[0]==="pointerdown",pe=Lu(c),Ce=c.ownerDocument||so,be=[0,0,0],Fe=[0,0,0],ut=0,Ee=function(){return ut=Nu()},Pe=function(Je,xt){return(Z.event=Je)&&m&&oT(Je.target,m)||xt&&_e&&Je.pointerType!=="touch"||J&&J(Je,xt)},st=function(){Z._vx.reset(),Z._vy.reset(),_t.pause(),g&&g(Z)},tt=function(){var Je=Z.deltaX=lx(be),xt=Z.deltaY=lx(Fe),ze=Math.abs(Je)>=r,dt=Math.abs(xt)>=r;H&&(ze||dt)&&H(Z,Je,xt,be,Fe),ze&&(F&&Z.deltaX>0&&F(Z),U&&Z.deltaX<0&&U(Z),b&&b(Z),X&&Z.deltaX<0!=je<0&&X(Z),je=Z.deltaX,be[0]=be[1]=be[2]=0),dt&&(k&&Z.deltaY>0&&k(Z),N&&Z.deltaY<0&&N(Z),A&&A(Z),K&&Z.deltaY<0!=Et<0&&K(Z),Et=Z.deltaY,Fe[0]=Fe[1]=Fe[2]=0),(Le||rt)&&(ee&&ee(Z),rt&&(y&&rt===1&&y(Z),P&&P(Z),rt=0),Le=!1),Dt&&!(Dt=!1)&&we&&we(Z),j&&(z(Z),j=!1),Ye=0},ke=function(Je,xt,ze){be[ze]+=Je,Fe[ze]+=xt,Z._vx.update(Je),Z._vy.update(xt),h?Ye||(Ye=requestAnimationFrame(tt)):tt()},ft=function(Je,xt){Se&&!Qe&&(Z.axis=Qe=Math.abs(Je)>Math.abs(xt)?"x":"y",Dt=!0),Qe!=="y"&&(be[2]+=Je,Z._vx.update(Je,!0)),Qe!=="x"&&(Fe[2]+=xt,Z._vy.update(xt,!0)),h?Ye||(Ye=requestAnimationFrame(tt)):tt()},lt=function(Je){if(!Pe(Je,1)){Je=fu(Je,p);var xt=Je.clientX,ze=Je.clientY,dt=xt-Z.x,nt=ze-Z.y,ct=Z.isDragging;Z.x=xt,Z.y=ze,(ct||(dt||nt)&&(Math.abs(Z.startX-xt)>=a||Math.abs(Z.startY-ze)>=a))&&(rt||(rt=ct?2:1),ct||(Z.isDragging=!0),ft(dt,nt))}},At=Z.onPress=function(He){Pe(He,1)||He&&He.button||(Z.axis=Qe=null,_t.pause(),Z.isPressed=!0,He=fu(He),je=Et=0,Z.startX=Z.x=He.clientX,Z.startY=Z.y=He.clientY,Z._vx.reset(),Z._vy.reset(),mi(V?c:Ce,Ur[1],lt,qe,!0),Z.deltaX=Z.deltaY=0,R&&R(Z))},G=Z.onRelease=function(He){if(!Pe(He,1)){pi(V?c:Ce,Ur[1],lt,!0);var Je=!isNaN(Z.y-Z.startY),xt=Z.isDragging,ze=xt&&(Math.abs(Z.x-Z.startX)>3||Math.abs(Z.y-Z.startY)>3),dt=fu(He);!ze&&Je&&(Z._vx.reset(),Z._vy.reset(),p&&ge&&$n.delayedCall(.08,function(){if(Nu()-ut>300&&!He.defaultPrevented){if(He.target.click)He.target.click();else if(Ce.createEvent){var nt=Ce.createEvent("MouseEvents");nt.initMouseEvent("click",!0,!0,Di,1,dt.screenX,dt.screenY,dt.clientX,dt.clientY,!1,!1,!1,!1,0,null),He.target.dispatchEvent(nt)}}})),Z.isDragging=Z.isGesturing=Z.isPressed=!1,g&&xt&&!V&&_t.restart(!0),rt&&tt(),x&&xt&&x(Z),T&&T(Z,ze)}},De=function(Je){return Je.touches&&Je.touches.length>1&&(Z.isGesturing=!0)&&le(Je,Z.isDragging)},de=function(){return(Z.isGesturing=!1)||I(Z)},ve=function(Je){if(!Pe(Je)){var xt=O(),ze=L();ke((xt-ne)*me,(ze-xe)*me,1),ne=xt,xe=ze,g&&_t.restart(!0)}},Ie=function(Je){if(!Pe(Je)){Je=fu(Je,p),z&&(j=!0);var xt=(Je.deltaMode===1?f:Je.deltaMode===2?Di.innerHeight:1)*E;ke(Je.deltaX*xt,Je.deltaY*xt,0),g&&!V&&_t.restart(!0)}},Oe=function(Je){if(!Pe(Je)){var xt=Je.clientX,ze=Je.clientY,dt=xt-Z.x,nt=ze-Z.y;Z.x=xt,Z.y=ze,Le=!0,g&&_t.restart(!0),(dt||nt)&&ft(dt,nt)}},mt=function(Je){Z.event=Je,se(Z)},Ot=function(Je){Z.event=Je,ce(Z)},on=function(Je){return Pe(Je)||fu(Je,p)&&Q(Z)};_t=Z._dc=$n.delayedCall(_||.25,st).pause(),Z.deltaX=Z.deltaY=0,Z._vx=Pm(0,50,!0),Z._vy=Pm(0,50,!0),Z.scrollX=O,Z.scrollY=L,Z.isDragging=Z.isGesturing=Z.isPressed=!1,IS(this),Z.enable=function(He){return Z.isEnabled||(mi(pe?Ce:c,"scroll",bm),l.indexOf("scroll")>=0&&mi(pe?Ce:c,"scroll",ve,qe,he),l.indexOf("wheel")>=0&&mi(c,"wheel",Ie,qe,he),(l.indexOf("touch")>=0&&LS||l.indexOf("pointer")>=0)&&(mi(c,Ur[0],At,qe,he),mi(Ce,Ur[2],G),mi(Ce,Ur[3],G),ge&&mi(c,"click",Ee,!0,!0),Q&&mi(c,"click",on),le&&mi(Ce,"gesturestart",De),I&&mi(Ce,"gestureend",de),se&&mi(c,Go+"enter",mt),ce&&mi(c,Go+"leave",Ot),ee&&mi(c,Go+"move",Oe)),Z.isEnabled=!0,Z.isDragging=Z.isGesturing=Z.isPressed=Le=rt=!1,Z._vx.reset(),Z._vy.reset(),ne=O(),xe=L(),He&&He.type&&At(He),oe&&oe(Z)),Z},Z.disable=function(){Z.isEnabled&&(tl.filter(function(He){return He!==Z&&Lu(He.target)}).length||pi(pe?Ce:c,"scroll",bm),Z.isPressed&&(Z._vx.reset(),Z._vy.reset(),pi(V?c:Ce,Ur[1],lt,!0)),pi(pe?Ce:c,"scroll",ve,he),pi(c,"wheel",Ie,he),pi(c,Ur[0],At,he),pi(Ce,Ur[2],G),pi(Ce,Ur[3],G),pi(c,"click",Ee,!0),pi(c,"click",on),pi(Ce,"gesturestart",De),pi(Ce,"gestureend",de),pi(c,Go+"enter",mt),pi(c,Go+"leave",Ot),pi(c,Go+"move",Oe),Z.isEnabled=Z.isPressed=Z.isDragging=!1,Ue&&Ue(Z))},Z.kill=Z.revert=function(){Z.disable();var He=tl.indexOf(Z);He>=0&&tl.splice(He,1),Ss===Z&&(Ss=0)},tl.push(Z),V&&Lu(c)&&(Ss=Z),Z.enable(S)},rT(o,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),o})();Tn.version="3.15.1";Tn.create=function(o){return new Tn(o)};Tn.register=kS;Tn.getAll=function(){return tl.slice()};Tn.getById=function(o){return tl.filter(function(e){return e.vars.id===o})[0]};US()&&$n.registerPlugin(Tn);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ze,Za,Nt,Kt,Ki,Xt,Yg,vd,qu,Du,yu,ff,si,Rd,Nm,vi,ux,cx,Qa,zS,wp,BS,_i,Lm,HS,VS,eo,Dm,qg,ll,$g,co,Im,Tp,df=1,oi=Date.now,Ap=oi(),Mr=0,Su=0,fx=function(e,t,n){var r=qi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},dx=function(e,t){return t&&(!qi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},aT=function o(){return Su&&requestAnimationFrame(o)},hx=function(){return Rd=1},px=function(){return Rd=0},jr=function(e){return e},Mu=function(e){return Math.round(e*1e5)/1e5||0},GS=function(){return typeof window<"u"},WS=function(){return Ze||GS()&&(Ze=window.gsap)&&Ze.registerPlugin&&Ze},oa=function(e){return!!~Yg.indexOf(e)},jS=function(e){return(e==="Height"?$g:Nt["inner"+e])||Ki["client"+e]||Xt["client"+e]},XS=function(e){return uo(e,"getBoundingClientRect")||(oa(e)?function(){return td.width=Nt.innerWidth,td.height=$g,td}:function(){return vs(e)})},lT=function(e,t,n){var r=n.d,a=n.d2,l=n.a;return(l=uo(e,"getBoundingClientRect"))?function(){return l()[r]}:function(){return(t?jS(a):e["client"+a])||0}},uT=function(e,t){return!t||~Zr.indexOf(e)?XS(e):function(){return td}},$r=function(e,t){var n=t.s,r=t.d2,a=t.d,l=t.a;return Math.max(0,(n="scroll"+r)&&(l=uo(e,n))?l()-XS(e)()[a]:oa(e)?(Ki[n]||Xt[n])-jS(r):e[n]-e["offset"+r])},hf=function(e,t){for(var n=0;n<Qa.length;n+=3)(!t||~t.indexOf(Qa[n+1]))&&e(Qa[n],Qa[n+1],Qa[n+2])},qi=function(e){return typeof e=="string"},ui=function(e){return typeof e=="function"},Eu=function(e){return typeof e=="number"},Wo=function(e){return typeof e=="object"},du=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Ia=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},Ua=Math.abs,YS="left",qS="top",Kg="right",Zg="bottom",na="width",ia="height",Iu="Right",Uu="Left",Fu="Top",Ou="Bottom",Rn="padding",mr="margin",xl="Width",Qg="Height",Dn="px",gr=function(e){return Nt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},cT=function(e){var t=gr(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},mx=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},vs=function(e,t){var n=t&&gr(e)[Nm]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ze.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},xd=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},$S=function(e){var t=[],n=e.labels,r=e.duration(),a;for(a in n)t.push(n[a]/r);return t},fT=function(e){return function(t){return Ze.utils.snap($S(e),t)}},Jg=function(e){var t=Ze.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,a){return r-a});return n?function(r,a,l){l===void 0&&(l=.001);var c;if(!a)return t(r);if(a>0){for(r-=l,c=0;c<n.length;c++)if(n[c]>=r)return n[c];return n[c-1]}else for(c=n.length,r+=l;c--;)if(n[c]<=r)return n[c];return n[0]}:function(r,a,l){l===void 0&&(l=.001);var c=t(r);return!a||Math.abs(c-r)<l||c-r<0==a<0?c:t(a<0?r-e:r+e)}},dT=function(e){return function(t,n){return Jg($S(e))(t,n.direction)}},pf=function(e,t,n,r){return n.split(",").forEach(function(a){return e(t,a,r)})},Gn=function(e,t,n,r,a){return e.addEventListener(t,n,{passive:!r,capture:!!a})},Vn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},mf=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},gx={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},gf={toggleActions:"play",anticipatePin:0},yd={top:0,left:0,center:.5,bottom:1,right:1},Zf=function(e,t){if(qi(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in yd?yd[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},_f=function(e,t,n,r,a,l,c,f){var h=a.startColor,p=a.endColor,g=a.fontSize,_=a.indent,m=a.fontWeight,E=Kt.createElement("div"),S=oa(n)||uo(n,"pinType")==="fixed",y=e.indexOf("scroller")!==-1,x=S?Xt:n.tagName==="IFRAME"?n.contentDocument.body:n,P=e.indexOf("start")!==-1,R=P?h:p,T="border-color:"+R+";font-size:"+g+";color:"+R+";font-weight:"+m+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return T+="position:"+((y||f)&&S?"fixed;":"absolute;"),(y||f||!S)&&(T+=(r===In?Kg:Zg)+":"+(l+parseFloat(_))+"px;"),c&&(T+="box-sizing:border-box;text-align:left;width:"+c.offsetWidth+"px;"),E._isStart=P,E.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),E.style.cssText=T,E.innerText=t||t===0?e+"-"+t:e,x.children[0]?x.insertBefore(E,x.children[0]):x.appendChild(E),E._offset=E["offset"+r.op.d2],Qf(E,0,r,P),E},Qf=function(e,t,n,r){var a={display:"block"},l=n[r?"os2":"p2"],c=n[r?"p2":"os2"];e._isFlipped=r,a[n.a+"Percent"]=r?-100:0,a[n.a]=r?"1px":0,a["border"+l+xl]=1,a["border"+c+xl]=0,a[n.p]=t+"px",Ze.set(e,a)},Pt=[],Um={},$u,_x=function(){return oi()-Mr>34&&($u||($u=requestAnimationFrame(Es)))},Fa=function(){(!_i||!_i.isPressed||_i.startX>Xt.clientWidth)&&(Lt.cache++,_i?$u||($u=requestAnimationFrame(Es)):Es(),Mr||la("scrollStart"),Mr=oi())},Cp=function(){VS=Nt.innerWidth,HS=Nt.innerHeight},wu=function(e){Lt.cache++,(e===!0||!si&&!BS&&!Kt.fullscreenElement&&!Kt.webkitFullscreenElement&&(!Lm||VS!==Nt.innerWidth||Math.abs(Nt.innerHeight-HS)>Nt.innerHeight*.25))&&vd.restart(!0)},aa={},hT=[],KS=function o(){return Vn(Mt,"scrollEnd",o)||$o(!0)},la=function(e){return aa[e]&&aa[e].map(function(t){return t()})||hT},Yi=[],ZS=function(e){for(var t=0;t<Yi.length;t+=5)(!e||Yi[t+4]&&Yi[t+4].query===e)&&(Yi[t].style.cssText=Yi[t+1],Yi[t].getBBox&&Yi[t].setAttribute("transform",Yi[t+2]||""),Yi[t+3].uncache=1)},QS=function(){Lt.cache++,Lt.forEach(function(e){return ui(e)&&(e.rec=e())})},e_=function(e,t){var n;for(vi=0;vi<Pt.length;vi++)n=Pt[vi],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));co=!0,t&&ZS(t),t||la("revert")},JS=function(e,t){Lt.cache++,(t||!xi)&&Lt.forEach(function(n){return ui(n)&&n.cacheID++&&(n.rec=0)}),qi(e)&&(qg=e,Nt.history.scrollRestoration!==e&&(Nt.history.scrollRestoration=e))},xi,ra=0,vx,pT=function(){if(vx!==ra){var e=vx=ra;requestAnimationFrame(function(){return e===ra&&$o(!0)})}},eM=function(){Xt.appendChild(ll),$g=!_i&&ll.offsetHeight||Nt.innerHeight,Xt.removeChild(ll)},xx=function(e){return qu(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},$o=function(e,t){if(Ki=Kt.documentElement,Xt=Kt.body,Yg=[Nt,Kt,Ki,Xt],Mr&&!e&&!co){Gn(Mt,"scrollEnd",KS);return}eM(),xi=Mt.isRefreshing=!0,co||QS();var n=la("refreshInit");zS&&Mt.sort(),t||e_(),Lt.forEach(function(r){ui(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),Pt.slice(0).forEach(function(r){return r.refresh()}),co=!1,Pt.forEach(function(r){if(r._subPinOffset&&r.pin){var a=r.vars.horizontal?"offsetWidth":"offsetHeight",l=r.pin[a];r.revert(!0,1),r.adjustPinSpacing(r.pin[a]-l),r.refresh()}}),Im=1,xx(!0),Pt.forEach(function(r){var a=$r(r.scroller,r._dir),l=r.vars.end==="max"||r._endClamp&&r.end>a,c=r._startClamp&&r.start>=a;(l||c)&&r.setPositions(c?a-1:r.start,l?Math.max(c?a:r.start+1,a):r.end,!0)}),xx(!1),Im=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),Lt.forEach(function(r){ui(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),JS(qg,1),vd.pause(),ra++,xi=2,Es(2),Pt.forEach(function(r){return ui(r.vars.onRefresh)&&r.vars.onRefresh(r)}),xi=Mt.isRefreshing=!1,la("refresh")},Fm=0,Jf=1,ku,Es=function(e){if(e===2||!xi&&!co){Mt.isUpdating=!0,ku&&ku.update(0);var t=Pt.length,n=oi(),r=n-Ap>=50,a=t&&Pt[0].scroll();if(Jf=Fm>a?-1:1,xi||(Fm=a),r&&(Mr&&!Rd&&n-Mr>200&&(Mr=0,la("scrollEnd")),yu=Ap,Ap=n),Jf<0){for(vi=t;vi-- >0;)Pt[vi]&&Pt[vi].update(0,r);Jf=1}else for(vi=0;vi<t;vi++)Pt[vi]&&Pt[vi].update(0,r);Mt.isUpdating=!1}$u=0},Om=[YS,qS,Zg,Kg,mr+Ou,mr+Iu,mr+Fu,mr+Uu,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],ed=Om.concat([na,ia,"boxSizing","max"+xl,"max"+Qg,"position",mr,Rn,Rn+Fu,Rn+Iu,Rn+Ou,Rn+Uu]),mT=function(e,t,n){ul(n);var r=e._gsap;if(r.spacerIsNative)ul(r.spacerState);else if(e._gsap.swappedIn){var a=t.parentNode;a&&(a.insertBefore(e,t),a.removeChild(t))}e._gsap.swappedIn=!1},Rp=function(e,t,n,r){if(!e._gsap.swappedIn){for(var a=Om.length,l=t.style,c=e.style,f;a--;)f=Om[a],l[f]=n[f];l.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(l.display="inline-block"),c[Zg]=c[Kg]="auto",l.flexBasis=n.flexBasis||"auto",l.overflow="visible",l.boxSizing="border-box",l[na]=xd(e,yi)+Dn,l[ia]=xd(e,In)+Dn,l[Rn]=c[mr]=c[qS]=c[YS]="0",ul(r),c[na]=c["max"+xl]=n[na],c[ia]=c["max"+Qg]=n[ia],c[Rn]=n[Rn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},gT=/([A-Z])/g,ul=function(e){if(e){var t=e.t.style,n=e.length,r=0,a,l;for((e.t._gsap||Ze.core.getCache(e.t)).uncache=1;r<n;r+=2)l=e[r+1],a=e[r],l?t[a]=l:t[a]&&t.removeProperty(a.replace(gT,"-$1").toLowerCase())}},vf=function(e){for(var t=ed.length,n=e.style,r=[],a=0;a<t;a++)r.push(ed[a],n[ed[a]]);return r.t=e,r},_T=function(e,t,n){for(var r=[],a=e.length,l=n?8:0,c;l<a;l+=2)c=e[l],r.push(c,c in t?t[c]:e[l+1]);return r.t=e.t,r},td={left:0,top:0},yx=function(e,t,n,r,a,l,c,f,h,p,g,_,m,E){ui(e)&&(e=e(f)),qi(e)&&e.substr(0,3)==="max"&&(e=_+(e.charAt(4)==="="?Zf("0"+e.substr(3),n):0));var S=m?m.time():0,y,x,P;if(m&&m.seek(0),isNaN(e)||(e=+e),Eu(e))m&&(e=Ze.utils.mapRange(m.scrollTrigger.start,m.scrollTrigger.end,0,_,e)),c&&Qf(c,n,r,!0);else{ui(t)&&(t=t(f));var R=(e||"0").split(" "),T,F,U,N;P=Ni(t,f)||Xt,T=vs(P)||{},(!T||!T.left&&!T.top)&&gr(P).display==="none"&&(N=P.style.display,P.style.display="block",T=vs(P),N?P.style.display=N:P.style.removeProperty("display")),F=Zf(R[0],T[r.d]),U=Zf(R[1]||"0",n),e=T[r.p]-h[r.p]-p+F+a-U,c&&Qf(c,U,r,n-U<20||c._isStart&&U>20),n-=n-U}if(E&&(f[E]=e||-.001,e<0&&(e=0)),l){var k=e+n,b=l._isStart;y="scroll"+r.d2,Qf(l,k,r,b&&k>20||!b&&(g?Math.max(Xt[y],Ki[y]):l.parentNode[y])<=k+1),g&&(h=vs(c),g&&(l.style[r.op.p]=h[r.op.p]-r.op.m-l._offset+Dn))}return m&&P&&(y=vs(P),m.seek(_),x=vs(P),m._caScrollDist=y[r.p]-x[r.p],e=e/m._caScrollDist*_),m&&m.seek(S),m?e:Math.round(e)},vT=/(webkit|moz|length|cssText|inset)/i,Sx=function(e,t,n,r){if(e.parentNode!==t){var a=e.style,l,c;if(t===Xt){e._stOrig=a.cssText,c=gr(e);for(l in c)!+l&&!vT.test(l)&&c[l]&&typeof a[l]=="string"&&l!=="0"&&(a[l]=c[l]);a.top=n,a.left=r}else a.cssText=e._stOrig;Ze.core.getCache(e).uncache=1,t.appendChild(e)}},tM=function(e,t,n){var r=t,a=r;return function(l){var c=Math.round(e());return c!==r&&c!==a&&Math.abs(c-r)>3&&Math.abs(c-a)>3&&(l=c,n&&n()),a=r,r=Math.round(l),r}},xf=function(e,t,n){var r={};r[t.p]="+="+n,Ze.set(e,r)},Mx=function(e,t){var n=vo(e,t),r="_scroll"+t.p2,a=function l(c,f,h,p,g){var _=l.tween,m=f.onComplete,E={};h=h||n();var S=tM(n,h,function(){_.kill(),l.tween=0});return g=p&&g||0,p=p||c-h,_&&_.kill(),f[r]=c,f.inherit=!1,f.modifiers=E,E[r]=function(){return S(h+p*_.ratio+g*_.ratio*_.ratio)},f.onUpdate=function(){Lt.cache++,l.tween&&Es()},f.onComplete=function(){l.tween=0,m&&m.call(_)},_=l.tween=Ze.to(e,f),_};return e[r]=n,n.wheelHandler=function(){return a.tween&&a.tween.kill()&&(a.tween=0)},Gn(e,"wheel",n.wheelHandler),Mt.isTouch&&Gn(e,"touchmove",n.wheelHandler),a},Mt=(function(){function o(t,n){Za||o.register(Ze)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Dm(this),this.init(t,n)}var e=o.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Su){this.update=this.refresh=this.kill=jr;return}n=mx(qi(n)||Eu(n)||n.nodeType?{trigger:n}:n,gf);var a=n,l=a.onUpdate,c=a.toggleClass,f=a.id,h=a.onToggle,p=a.onRefresh,g=a.scrub,_=a.trigger,m=a.pin,E=a.pinSpacing,S=a.invalidateOnRefresh,y=a.anticipatePin,x=a.onScrubComplete,P=a.onSnapComplete,R=a.once,T=a.snap,F=a.pinReparent,U=a.pinSpacer,N=a.containerAnimation,k=a.fastScrollEnd,b=a.preventOverlaps,A=n.horizontal||n.containerAnimation&&n.horizontal!==!1?yi:In,H=!g&&g!==0,X=Ni(n.scroller||Nt),K=Ze.core.getCache(X),se=oa(X),ce=("pinType"in n?n.pinType:uo(X,"pinType")||se&&"fixed")==="fixed",ee=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],J=H&&n.toggleActions.split(" "),V="markers"in n?n.markers:gf.markers,le=se?0:parseFloat(gr(X)["border"+A.p2+xl])||0,I=this,z=n.onRefreshInit&&function(){return n.onRefreshInit(I)},oe=lT(X,se,A),Ue=uT(X,se),Q=0,me=0,he=0,ge=vo(X,A),Se,we,Ye,_t,rt,Le,j,Dt,Qe,Z,je,Et,qe,O,L,ne,xe,_e,pe,Ce,be,Fe,ut,Ee,Pe,st,tt,ke,ft,lt,At,G,De,de,ve,Ie,Oe,mt,Ot;if(I._startClamp=I._endClamp=!1,I._dir=A,y*=45,I.scroller=X,I.scroll=N?N.time.bind(N):ge,_t=ge(),co&&ge.rec==null&&(ge.rec=_t),I.vars=n,r=r||n.animation,"refreshPriority"in n&&(zS=1,n.refreshPriority===-9999&&(ku=I)),K.tweenScroll=K.tweenScroll||{top:Mx(X,In),left:Mx(X,yi)},I.tweenTo=Se=K.tweenScroll[A.p],I.scrubDuration=function(ze){De=Eu(ze)&&ze,De?G?G.duration(ze):G=Ze.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:De,paused:!0,onComplete:function(){return x&&x(I)}}):(G&&G.progress(1).kill(),G=0)},r&&(r.vars.lazy=!1,r._initted&&!I.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),I.animation=r.pause(),r.scrollTrigger=I,I.scrubDuration(g),lt=0,f||(f=r.vars.id)),T&&((!Wo(T)||T.push)&&(T={snapTo:T}),"scrollBehavior"in Xt.style&&Ze.set(se?[Xt,Ki]:X,{scrollBehavior:"auto"}),Lt.forEach(function(ze){return ui(ze)&&ze.target===(se?Kt.scrollingElement||Ki:X)&&(ze.smooth=!1)}),Ye=ui(T.snapTo)?T.snapTo:T.snapTo==="labels"?fT(r):T.snapTo==="labelsDirectional"?dT(r):T.directional!==!1?function(ze,dt){return Jg(T.snapTo)(ze,oi()-me<500?0:dt.direction)}:Ze.utils.snap(T.snapTo),de=T.duration||{min:.1,max:2},de=Wo(de)?Du(de.min,de.max):Du(de,de),ve=Ze.delayedCall(T.delay||De/2||.1,function(){var ze=ge(),dt=oi()-me<500,nt=Se.tween;if((dt||Math.abs(I.getVelocity())<10)&&!nt&&!Rd&&Q!==ze){var ct=(ze-Le)/O,rn=r&&!H?r.totalProgress():ct,wt=dt?0:(rn-At)/(oi()-yu)*1e3||0,jt=Ze.utils.clamp(-ct,1-ct,Ua(wt/2)*wt/.185),yn=ct+(T.inertia===!1?0:jt),Yt,qt,It=T,Zn=It.onStart,Qt=It.onInterrupt,Xn=It.onComplete;if(Yt=Ye(yn,I),Eu(Yt)||(Yt=yn),qt=Math.max(0,Math.round(Le+Yt*O)),ze<=j&&ze>=Le&&qt!==ze){if(nt&&!nt._initted&&nt.data<=Ua(qt-ze))return;T.inertia===!1&&(jt=Yt-ct),Se(qt,{duration:de(Ua(Math.max(Ua(yn-rn),Ua(Yt-rn))*.185/wt/.05||0)),ease:T.ease||"power3",data:Ua(qt-ze),onInterrupt:function(){return ve.restart(!0)&&Qt&&Ia(I,Qt)},onComplete:function(){I.update(),Q=ge(),r&&!H&&(G?G.resetTo("totalProgress",Yt,r._tTime/r._tDur):r.progress(Yt)),lt=At=r&&!H?r.totalProgress():I.progress,P&&P(I),Xn&&Ia(I,Xn)}},ze,jt*O,qt-ze-jt*O),Zn&&Ia(I,Zn,Se.tween)}}else I.isActive&&Q!==ze&&ve.restart(!0)}).pause()),f&&(Um[f]=I),_=I.trigger=Ni(_||m!==!0&&m),Ot=_&&_._gsap&&_._gsap.stRevert,Ot&&(Ot=Ot(I)),m=m===!0?_:Ni(m),qi(c)&&(c={targets:_,className:c}),m&&(E===!1||E===mr||(E=!E&&m.parentNode&&m.parentNode.style&&gr(m.parentNode).display==="flex"?!1:Rn),I.pin=m,we=Ze.core.getCache(m),we.spacer?L=we.pinState:(U&&(U=Ni(U),U&&!U.nodeType&&(U=U.current||U.nativeElement),we.spacerIsNative=!!U,U&&(we.spacerState=vf(U))),we.spacer=_e=U||Kt.createElement("div"),_e.classList.add("pin-spacer"),f&&_e.classList.add("pin-spacer-"+f),we.pinState=L=vf(m)),n.force3D!==!1&&Ze.set(m,{force3D:!0}),I.spacer=_e=we.spacer,ft=gr(m),Ee=ft[E+A.os2],Ce=Ze.getProperty(m),be=Ze.quickSetter(m,A.a,Dn),Rp(m,_e,ft),xe=vf(m)),V){Et=Wo(V)?mx(V,gx):gx,Z=_f("scroller-start",f,X,A,Et,0),je=_f("scroller-end",f,X,A,Et,0,Z),pe=Z["offset"+A.op.d2];var on=Ni(uo(X,"content")||X);Dt=this.markerStart=_f("start",f,on,A,Et,pe,0,N),Qe=this.markerEnd=_f("end",f,on,A,Et,pe,0,N),N&&(mt=Ze.quickSetter([Dt,Qe],A.a,Dn)),!ce&&!(Zr.length&&uo(X,"fixedMarkers")===!0)&&(cT(se?Xt:X),Ze.set([Z,je],{force3D:!0}),st=Ze.quickSetter(Z,A.a,Dn),ke=Ze.quickSetter(je,A.a,Dn))}if(N){var He=N.vars.onUpdate,Je=N.vars.onUpdateParams;N.eventCallback("onUpdate",function(){I.update(0,0,1),He&&He.apply(N,Je||[])})}if(I.previous=function(){return Pt[Pt.indexOf(I)-1]},I.next=function(){return Pt[Pt.indexOf(I)+1]},I.revert=function(ze,dt){if(!dt)return I.kill(!0);var nt=ze!==!1||!I.enabled,ct=si;nt!==I.isReverted&&(nt&&(Ie=Math.max(ge(),I.scroll.rec||0),he=I.progress,Oe=r&&r.progress()),Dt&&[Dt,Qe,Z,je].forEach(function(rn){return rn.style.display=nt?"none":"block"}),nt&&(si=I,I.update(nt)),m&&(!F||!I.isActive)&&(nt?mT(m,_e,L):Rp(m,_e,gr(m),Pe)),nt||I.update(nt),si=ct,I.isReverted=nt)},I.refresh=function(ze,dt,nt,ct){if(!((si||!I.enabled)&&!dt)){if(m&&ze&&Mr){Gn(o,"scrollEnd",KS);return}!xi&&z&&z(I),si=I,Se.tween&&!nt&&(Se.tween.kill(),Se.tween=0),G&&G.pause(),S&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(an){return an.vars.immediateRender&&an.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),I.isReverted||I.revert(!0,!0),I._subPinOffset=!1;var rn=oe(),wt=Ue(),jt=N?N.duration():$r(X,A),yn=O<=.01||!O,Yt=0,qt=ct||0,It=Wo(nt)?nt.end:n.end,Zn=n.endTrigger||_,Qt=Wo(nt)?nt.start:n.start||(n.start===0||!_?0:m?"0 0":"0 100%"),Xn=I.pinnedContainer=n.pinnedContainer&&Ni(n.pinnedContainer,I),D=_&&Math.max(0,Pt.indexOf(I))||0,Y=D,ie,re,$,Re,ye,Be,Ge,gt,vt,$e,St,Ft,Ct;for(V&&Wo(nt)&&(Ft=Ze.getProperty(Z,A.p),Ct=Ze.getProperty(je,A.p));Y-- >0;)Be=Pt[Y],Be.end||Be.refresh(0,1)||(si=I),Ge=Be.pin,Ge&&(Ge===_||Ge===m||Ge===Xn)&&!Be.isReverted&&($e||($e=[]),$e.unshift(Be),Be.revert(!0,!0)),Be!==Pt[Y]&&(D--,Y--);for(ui(Qt)&&(Qt=Qt(I)),Qt=fx(Qt,"start",I),Le=yx(Qt,_,rn,A,ge(),Dt,Z,I,wt,le,ce,jt,N,I._startClamp&&"_startClamp")||(m?-.001:0),ui(It)&&(It=It(I)),qi(It)&&!It.indexOf("+=")&&(~It.indexOf(" ")?It=(qi(Qt)?Qt.split(" ")[0]:"")+It:(Yt=Zf(It.substr(2),rn),It=qi(Qt)?Qt:(N?Ze.utils.mapRange(0,N.duration(),N.scrollTrigger.start,N.scrollTrigger.end,Le):Le)+Yt,Zn=_)),It=fx(It,"end",I),j=Math.max(Le,yx(It||(Zn?"100% 0":jt),Zn,rn,A,ge()+Yt,Qe,je,I,wt,le,ce,jt,N,I._endClamp&&"_endClamp"))||-.001,Yt=0,Y=D;Y--;)Be=Pt[Y]||{},Ge=Be.pin,Ge&&Be.start-Be._pinPush<=Le&&!N&&Be.end>0&&(ie=Be.end-(I._startClamp?Math.max(0,Be.start):Be.start),(Ge===_&&Be.start-Be._pinPush<Le||Ge===Xn)&&isNaN(Qt)&&(Yt+=ie*(1-Be.progress)),Ge===m&&(qt+=ie));if(Le+=Yt,j+=Yt,I._startClamp&&(I._startClamp+=Yt),I._endClamp&&!xi&&(I._endClamp=j||-.001,j=Math.min(j,$r(X,A))),O=j-Le||(Le-=.01)&&.001,yn&&(he=Ze.utils.clamp(0,1,Ze.utils.normalize(Le,j,Ie))),I._pinPush=qt,Dt&&Yt&&(ie={},ie[A.a]="+="+Yt,Xn&&(ie[A.p]="-="+ge()),Ze.set([Dt,Qe],ie)),m&&!(Im&&I.end>=$r(X,A)))ie=gr(m),Re=A===In,$=ge(),Fe=parseFloat(Ce(A.a))+qt,!jt&&j>1&&(St=(se?Kt.scrollingElement||Ki:X).style,St={style:St,value:St["overflow"+A.a.toUpperCase()]},se&&gr(Xt)["overflow"+A.a.toUpperCase()]!=="scroll"&&(St.style["overflow"+A.a.toUpperCase()]="scroll")),Rp(m,_e,ie),xe=vf(m),re=vs(m,!0),gt=ce&&vo(X,Re?yi:In)(),E?(Pe=[E+A.os2,O+qt+Dn],Pe.t=_e,Y=E===Rn?xd(m,A)+O+qt:0,Y&&(Pe.push(A.d,Y+Dn),_e.style.flexBasis!=="auto"&&(_e.style.flexBasis=Y+Dn)),ul(Pe),Xn&&Pt.forEach(function(an){an.pin===Xn&&an.vars.pinSpacing!==!1&&(an._subPinOffset=!0)}),ce&&ge(Ie)):(Y=xd(m,A),Y&&_e.style.flexBasis!=="auto"&&(_e.style.flexBasis=Y+Dn)),ce&&(ye={top:re.top+(Re?$-Le:gt)+Dn,left:re.left+(Re?gt:$-Le)+Dn,boxSizing:"border-box",position:"fixed"},ye[na]=ye["max"+xl]=Math.ceil(re.width)+Dn,ye[ia]=ye["max"+Qg]=Math.ceil(re.height)+Dn,ye[mr]=ye[mr+Fu]=ye[mr+Iu]=ye[mr+Ou]=ye[mr+Uu]="0",ye[Rn]=ie[Rn],ye[Rn+Fu]=ie[Rn+Fu],ye[Rn+Iu]=ie[Rn+Iu],ye[Rn+Ou]=ie[Rn+Ou],ye[Rn+Uu]=ie[Rn+Uu],ne=_T(L,ye,F),xi&&ge(0)),r?(vt=r._initted,wp(1),r.render(r.duration(),!0,!0),ut=Ce(A.a)-Fe+O+qt,tt=Math.abs(O-ut)>1,ce&&tt&&ne.splice(ne.length-2,2),r.render(0,!0,!0),vt||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),wp(0)):ut=O,St&&(St.value?St.style["overflow"+A.a.toUpperCase()]=St.value:St.style.removeProperty("overflow-"+A.a));else if(_&&ge()&&!N)for(re=_.parentNode;re&&re!==Xt;)re._pinOffset&&(Le-=re._pinOffset,j-=re._pinOffset),re=re.parentNode;$e&&$e.forEach(function(an){return an.revert(!1,!0)}),I.start=Le,I.end=j,_t=rt=xi?Ie:ge(),!N&&!xi&&!co&&(_t<Ie&&ge(Ie),I.scroll.rec=0),I.revert(!1,!0),me=oi(),ve&&(Q=-1,ve.restart(!0)),si=0,r&&H&&(r._initted||Oe)&&r.progress()!==Oe&&r.progress(Oe||0,!0).render(r.time(),!0,!0),(yn||he!==I.progress||N||S||r&&!r._initted)&&(r&&!H&&(r._initted||he||r.vars.immediateRender!==!1)&&r.totalProgress(N&&Le<-.001&&!he?Ze.utils.normalize(Le,j,0):he,!0),I.progress=yn||(_t-Le)/O===he?0:he),m&&E&&(_e._pinOffset=Math.round(I.progress*ut)),G&&G.invalidate(),isNaN(Ft)||(Ft-=Ze.getProperty(Z,A.p),Ct-=Ze.getProperty(je,A.p),xf(Z,A,Ft),xf(Dt,A,Ft-(ct||0)),xf(je,A,Ct),xf(Qe,A,Ct-(ct||0))),yn&&!xi&&I.update(),p&&!xi&&!qe&&(qe=!0,p(I),qe=!1)}},I.getVelocity=function(){return(ge()-rt)/(oi()-yu)*1e3||0},I.endAnimation=function(){du(I.callbackAnimation),r&&(G?G.progress(1):r.paused()?H||du(r,I.direction<0,1):du(r,r.reversed()))},I.labelToScroll=function(ze){return r&&r.labels&&(Le||I.refresh()||Le)+r.labels[ze]/r.duration()*O||0},I.getTrailing=function(ze){var dt=Pt.indexOf(I),nt=I.direction>0?Pt.slice(0,dt).reverse():Pt.slice(dt+1);return(qi(ze)?nt.filter(function(ct){return ct.vars.preventOverlaps===ze}):nt).filter(function(ct){return I.direction>0?ct.end<=Le:ct.start>=j})},I.update=function(ze,dt,nt){if(!(N&&!nt&&!ze)){var ct=xi===!0?Ie:I.scroll(),rn=ze?0:(ct-Le)/O,wt=rn<0?0:rn>1?1:rn||0,jt=I.progress,yn,Yt,qt,It,Zn,Qt,Xn,D;if(dt&&(rt=_t,_t=N?ge():ct,T&&(At=lt,lt=r&&!H?r.totalProgress():wt)),y&&m&&!si&&!df&&Mr&&(!wt&&Le<ct+(ct-rt)/(oi()-yu)*y?wt=1e-4:wt===1&&j>ct+(ct-rt)/(oi()-yu)*y&&(wt=.9999)),wt!==jt&&I.enabled){if(yn=I.isActive=!!wt&&wt<1,Yt=!!jt&&jt<1,Qt=yn!==Yt,Zn=Qt||!!wt!=!!jt,I.direction=wt>jt?1:-1,I.progress=wt,Zn&&!si&&(qt=wt&&!jt?0:wt===1?1:jt===1?2:3,H&&(It=!Qt&&J[qt+1]!=="none"&&J[qt+1]||J[qt],D=r&&(It==="complete"||It==="reset"||It in r))),b&&(Qt||D)&&(D||g||!r)&&(ui(b)?b(I):I.getTrailing(b).forEach(function($){return $.endAnimation()})),H||(G&&!si&&!df?(G._dp._time-G._start!==G._time&&G.render(G._dp._time-G._start),G.resetTo?G.resetTo("totalProgress",wt,r._tTime/r._tDur):(G.vars.totalProgress=wt,G.invalidate().restart())):r&&r.totalProgress(wt,!!(si&&(me||ze)))),m){if(ze&&E&&(_e.style[E+A.os2]=Ee),!ce)be(Mu(Fe+ut*wt));else if(Zn){if(Xn=!ze&&wt>jt&&j+1>ct&&ct+1>=$r(X,A),F)if(!ze&&(yn||Xn)){var Y=vs(m,!0),ie=ct-Le;Sx(m,Xt,Y.top+(A===In?ie:0)+Dn,Y.left+(A===In?0:ie)+Dn)}else Sx(m,_e);ul(yn||Xn?ne:xe),tt&&wt<1&&yn||be(Fe+(wt===1&&!Xn?ut:0))}}T&&!Se.tween&&!si&&!df&&ve.restart(!0),c&&(Qt||R&&wt&&(wt<1||!Tp))&&qu(c.targets).forEach(function($){return $.classList[yn||R?"add":"remove"](c.className)}),l&&!H&&!ze&&l(I),Zn&&!si?(H&&(D&&(It==="complete"?r.pause().totalProgress(1):It==="reset"?r.restart(!0).pause():It==="restart"?r.restart(!0):r[It]()),l&&l(I)),(Qt||!Tp)&&(h&&Qt&&Ia(I,h),ee[qt]&&Ia(I,ee[qt]),R&&(wt===1?I.kill(!1,1):ee[qt]=0),Qt||(qt=wt===1?1:3,ee[qt]&&Ia(I,ee[qt]))),k&&!yn&&Math.abs(I.getVelocity())>(Eu(k)?k:2500)&&(du(I.callbackAnimation),G?G.progress(1):du(r,It==="reverse"?1:!wt,1))):H&&l&&!si&&l(I)}if(ke){var re=N?ct/N.duration()*(N._caScrollDist||0):ct;st(re+(Z._isFlipped?1:0)),ke(re)}mt&&mt(-ct/N.duration()*(N._caScrollDist||0))}},I.enable=function(ze,dt){I.enabled||(I.enabled=!0,Gn(X,"resize",wu),se||Gn(X,"scroll",Fa),z&&Gn(o,"refreshInit",z),ze!==!1&&(I.progress=he=0,_t=rt=Q=ge()),dt!==!1&&I.refresh())},I.getTween=function(ze){return ze&&Se?Se.tween:G},I.setPositions=function(ze,dt,nt,ct){if(N){var rn=N.scrollTrigger,wt=N.duration(),jt=rn.end-rn.start;ze=rn.start+jt*ze/wt,dt=rn.start+jt*dt/wt}I.refresh(!1,!1,{start:dx(ze,nt&&!!I._startClamp),end:dx(dt,nt&&!!I._endClamp)},ct),I.update()},I.adjustPinSpacing=function(ze){if(Pe&&ze){var dt=Pe.indexOf(A.d)+1;Pe[dt]=parseFloat(Pe[dt])+ze+Dn,Pe[1]=parseFloat(Pe[1])+ze+Dn,ul(Pe)}},I.disable=function(ze,dt){if(ze!==!1&&I.revert(!0,!0),I.enabled&&(I.enabled=I.isActive=!1,dt||G&&G.pause(),Ie=0,we&&(we.uncache=1),z&&Vn(o,"refreshInit",z),ve&&(ve.pause(),Se.tween&&Se.tween.kill()&&(Se.tween=0)),!se)){for(var nt=Pt.length;nt--;)if(Pt[nt].scroller===X&&Pt[nt]!==I)return;Vn(X,"resize",wu),se||Vn(X,"scroll",Fa)}},I.kill=function(ze,dt){I.disable(ze,dt),G&&!dt&&G.kill(),f&&delete Um[f];var nt=Pt.indexOf(I);nt>=0&&Pt.splice(nt,1),nt===vi&&Jf>0&&vi--,nt=0,Pt.forEach(function(ct){return ct.scroller===I.scroller&&(nt=1)}),nt||xi||co||(I.scroll.rec=0),r&&(r.scrollTrigger=null,ze&&r.revert({kill:!1}),dt||r.kill()),Dt&&[Dt,Qe,Z,je].forEach(function(ct){return ct.parentNode&&ct.parentNode.removeChild(ct)}),ku===I&&(ku=0),m&&(we&&(we.uncache=1),nt=0,Pt.forEach(function(ct){return ct.pin===m&&nt++}),nt||(we.spacer=0)),n.onKill&&n.onKill(I)},Pt.push(I),I.enable(!1,!1),Ot&&Ot(I),r&&r.add&&!O){var xt=I.update;I.update=function(){I.update=xt,Lt.cache++,Le||j||I.refresh()},Ze.delayedCall(.01,I.update),O=.01,Le=j=0}else I.refresh();m&&pT()},o.register=function(n){return Za||(Ze=n||WS(),GS()&&window.document&&o.enable(),Za=Su),Za},o.defaults=function(n){if(n)for(var r in n)gf[r]=n[r];return gf},o.disable=function(n,r){Su=0,Pt.forEach(function(l){return l[r?"kill":"disable"](n)}),Vn(Nt,"wheel",Fa),Vn(Kt,"scroll",Fa),clearInterval(ff),Vn(Kt,"touchcancel",jr),Vn(Xt,"touchstart",jr),pf(Vn,Kt,"pointerdown,touchstart,mousedown",hx),pf(Vn,Kt,"pointerup,touchend,mouseup",px),vd.kill(),hf(Vn);for(var a=0;a<Lt.length;a+=3)mf(Vn,Lt[a],Lt[a+1]),mf(Vn,Lt[a],Lt[a+2])},o.enable=function(){if(Nt=window,Kt=document,Ki=Kt.documentElement,Xt=Kt.body,Ze){if(qu=Ze.utils.toArray,Du=Ze.utils.clamp,Dm=Ze.core.context||jr,wp=Ze.core.suppressOverwrites||jr,qg=Nt.history.scrollRestoration||"auto",Fm=Nt.pageYOffset||0,Ze.core.globals("ScrollTrigger",o),Xt){Su=1,ll=document.createElement("div"),ll.style.height="100vh",ll.style.position="absolute",eM(),aT(),Tn.register(Ze),o.isTouch=Tn.isTouch,eo=Tn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Lm=Tn.isTouch===1,Gn(Nt,"wheel",Fa),Yg=[Nt,Kt,Ki,Xt],Ze.matchMedia?(o.matchMedia=function(p){var g=Ze.matchMedia(),_;for(_ in p)g.add(_,p[_]);return g},Ze.addEventListener("matchMediaInit",function(){QS(),e_()}),Ze.addEventListener("matchMediaRevert",function(){return ZS()}),Ze.addEventListener("matchMedia",function(){$o(0,1),la("matchMedia")}),Ze.matchMedia().add("(orientation: portrait)",function(){return Cp(),Cp})):console.warn("Requires GSAP 3.11.0 or later"),Cp(),Gn(Kt,"scroll",Fa);var n=Xt.hasAttribute("style"),r=Xt.style,a=r.borderTopStyle,l=Ze.core.Animation.prototype,c,f;for(l.revert||Object.defineProperty(l,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",c=vs(Xt),In.m=Math.round(c.top+In.sc())||0,yi.m=Math.round(c.left+yi.sc())||0,a?r.borderTopStyle=a:r.removeProperty("border-top-style"),n||(Xt.setAttribute("style",""),Xt.removeAttribute("style")),ff=setInterval(_x,250),Ze.delayedCall(.5,function(){return df=0}),Gn(Kt,"touchcancel",jr),Gn(Xt,"touchstart",jr),pf(Gn,Kt,"pointerdown,touchstart,mousedown",hx),pf(Gn,Kt,"pointerup,touchend,mouseup",px),Nm=Ze.utils.checkPrefix("transform"),ed.push(Nm),Za=oi(),vd=Ze.delayedCall(.2,$o).pause(),Qa=[Kt,"visibilitychange",function(){var p=Nt.innerWidth,g=Nt.innerHeight;Kt.hidden?(ux=p,cx=g):(ux!==p||cx!==g)&&wu()},Kt,"DOMContentLoaded",$o,Nt,"load",$o,Nt,"resize",wu],hf(Gn),Pt.forEach(function(p){return p.enable(0,1)}),f=0;f<Lt.length;f+=3)mf(Vn,Lt[f],Lt[f+1]),mf(Vn,Lt[f],Lt[f+2])}else if(Kt){var h=function p(){o.enable(),Kt.removeEventListener("DOMContentLoaded",p)};Kt.addEventListener("DOMContentLoaded",h)}}},o.config=function(n){"limitCallbacks"in n&&(Tp=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(ff)||(ff=r)&&setInterval(_x,r),"ignoreMobileResize"in n&&(Lm=o.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(hf(Vn)||hf(Gn,n.autoRefreshEvents||"none"),BS=(n.autoRefreshEvents+"").indexOf("resize")===-1)},o.scrollerProxy=function(n,r){var a=Ni(n),l=Lt.indexOf(a),c=oa(a);~l&&Lt.splice(l,c?6:2),r&&(c?Zr.unshift(Nt,r,Xt,r,Ki,r):Zr.unshift(a,r))},o.clearMatchMedia=function(n){Pt.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},o.isInViewport=function(n,r,a){var l=(qi(n)?Ni(n):n).getBoundingClientRect(),c=l[a?na:ia]*r||0;return a?l.right-c>0&&l.left+c<Nt.innerWidth:l.bottom-c>0&&l.top+c<Nt.innerHeight},o.positionInViewport=function(n,r,a){qi(n)&&(n=Ni(n));var l=n.getBoundingClientRect(),c=l[a?na:ia],f=r==null?c/2:r in yd?yd[r]*c:~r.indexOf("%")?parseFloat(r)*c/100:parseFloat(r)||0;return a?(l.left+f)/Nt.innerWidth:(l.top+f)/Nt.innerHeight},o.killAll=function(n){if(Pt.slice(0).forEach(function(a){return a.vars.id!=="ScrollSmoother"&&a.kill()}),n!==!0){var r=aa.killAll||[];aa={},r.forEach(function(a){return a()})}},o})();Mt.version="3.15.1";Mt.saveStyles=function(o){return o?qu(o).forEach(function(e){if(e&&e.style){var t=Yi.indexOf(e);t>=0&&Yi.splice(t,5),Yi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ze.core.getCache(e),Dm())}}):Yi};Mt.revert=function(o,e){return e_(!o,e)};Mt.create=function(o,e){return new Mt(o,e)};Mt.refresh=function(o){return o?wu(!0):(Za||Mt.register())&&$o(!0)};Mt.update=function(o){return++Lt.cache&&Es(o===!0?2:0)};Mt.clearScrollMemory=JS;Mt.maxScroll=function(o,e){return $r(o,e?yi:In)};Mt.getScrollFunc=function(o,e){return vo(Ni(o),e?yi:In)};Mt.getById=function(o){return Um[o]};Mt.getAll=function(){return Pt.filter(function(o){return o.vars.id!=="ScrollSmoother"})};Mt.isScrolling=function(){return!!Mr};Mt.snapDirectional=Jg;Mt.addEventListener=function(o,e){var t=aa[o]||(aa[o]=[]);~t.indexOf(e)||t.push(e)};Mt.removeEventListener=function(o,e){var t=aa[o],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};Mt.batch=function(o,e){var t=[],n={},r=e.interval||.016,a=e.batchMax||1e9,l=function(h,p){var g=[],_=[],m=Ze.delayedCall(r,function(){p(g,_),g=[],_=[]}).pause();return function(E){g.length||m.restart(!0),g.push(E.trigger),_.push(E),a<=g.length&&m.progress(1)}},c;for(c in e)n[c]=c.substr(0,2)==="on"&&ui(e[c])&&c!=="onRefreshInit"?l(c,e[c]):e[c];return ui(a)&&(a=a(),Gn(Mt,"refresh",function(){return a=e.batchMax()})),qu(o).forEach(function(f){var h={};for(c in n)h[c]=n[c];h.trigger=f,t.push(Mt.create(h))}),t};var Ex=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},bp=function o(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Tn.isTouch?" pinch-zoom":""):"none",e===Ki&&o(Xt,t)},yf={auto:1,scroll:1},xT=function(e){var t=e.event,n=e.target,r=e.axis,a=(t.changedTouches?t.changedTouches[0]:t).target,l=a._gsap||Ze.core.getCache(a),c=oi(),f;if(!l._isScrollT||c-l._isScrollT>2e3){for(;a&&a!==Xt&&(a.scrollHeight<=a.clientHeight&&a.scrollWidth<=a.clientWidth||!(yf[(f=gr(a)).overflowY]||yf[f.overflowX]));)a=a.parentNode;l._isScroll=a&&a!==n&&!oa(a)&&(yf[(f=gr(a)).overflowY]||yf[f.overflowX]),l._isScrollT=c}(l._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},nM=function(e,t,n,r){return Tn.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&xT,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&Gn(Kt,Tn.eventTypes[0],Tx,!1,!0)},onDisable:function(){return Vn(Kt,Tn.eventTypes[0],Tx,!0)}})},yT=/(input|label|select|textarea)/i,wx,Tx=function(e){var t=yT.test(e.target.tagName);(t||wx)&&(e._gsapAllow=!0,wx=t)},ST=function(e){Wo(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,a=t.allowNestedScroll,l=t.onRelease,c,f,h=Ni(e.target)||Ki,p=Ze.core.globals().ScrollSmoother,g=p&&p.get(),_=eo&&(e.content&&Ni(e.content)||g&&e.content!==!1&&!g.smooth()&&g.content()),m=vo(h,In),E=vo(h,yi),S=1,y=(Tn.isTouch&&Nt.visualViewport?Nt.visualViewport.scale*Nt.visualViewport.width:Nt.outerWidth)/Nt.innerWidth,x=0,P=ui(r)?function(){return r(c)}:function(){return r||2.8},R,T,F=nM(h,e.type,!0,a),U=function(){return T=!1},N=jr,k=jr,b=function(){f=$r(h,In),k=Du(eo?1:0,f),n&&(N=Du(0,$r(h,yi))),R=ra},A=function(){_._gsap.y=Mu(parseFloat(_._gsap.y)+m.offset)+"px",_.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(_._gsap.y)+", 0, 1)",m.offset=m.cacheID=0},H=function(){if(T){requestAnimationFrame(U);var V=Mu(c.deltaY/2),le=k(m.v-V);if(_&&le!==m.v+m.offset){m.offset=le-m.v;var I=Mu((parseFloat(_&&_._gsap.y)||0)-m.offset);_.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+I+", 0, 1)",_._gsap.y=I+"px",m.cacheID=Lt.cache,Es()}return!0}m.offset&&A(),T=!0},X,K,se,ce,ee=function(){b(),X.isActive()&&X.vars.scrollY>f&&(m()>f?X.progress(1)&&m(f):X.resetTo("scrollY",f))};return _&&Ze.set(_,{y:"+=0"}),e.ignoreCheck=function(J){return eo&&J.type==="touchmove"&&H()||S>1.05&&J.type!=="touchstart"||c.isGesturing||J.touches&&J.touches.length>1},e.onPress=function(){T=!1;var J=S;S=Mu((Nt.visualViewport&&Nt.visualViewport.scale||1)/y),X.pause(),J!==S&&bp(h,S>1.01?!0:n?!1:"x"),K=E(),se=m(),b(),R=ra},e.onRelease=e.onGestureStart=function(J,V){if(m.offset&&A(),!V)ce.restart(!0);else{Lt.cache++;var le=P(),I,z;n&&(I=E(),z=I+le*.05*-J.velocityX/.227,le*=Ex(E,I,z,$r(h,yi)),X.vars.scrollX=N(z)),I=m(),z=I+le*.05*-J.velocityY/.227,le*=Ex(m,I,z,$r(h,In)),X.vars.scrollY=k(z),X.invalidate().duration(le).play(.01),(eo&&X.vars.scrollY>=f||I>=f-1)&&Ze.to({},{onUpdate:ee,duration:le})}l&&l(J)},e.onWheel=function(){X._ts&&X.pause(),oi()-x>1e3&&(R=0,x=oi())},e.onChange=function(J,V,le,I,z){if(ra!==R&&b(),V&&n&&E(N(I[2]===V?K+(J.startX-J.x):E()+V-I[1])),le){m.offset&&A();var oe=z[2]===le,Ue=oe?se+J.startY-J.y:m()+le-z[1],Q=k(Ue);oe&&Ue!==Q&&(se+=Q-Ue),m(Q)}(le||V)&&Es()},e.onEnable=function(){bp(h,n?!1:"x"),Mt.addEventListener("refresh",ee),Gn(Nt,"resize",ee),m.smooth&&(m.target.style.scrollBehavior="auto",m.smooth=E.smooth=!1),F.enable()},e.onDisable=function(){bp(h,!0),Vn(Nt,"resize",ee),Mt.removeEventListener("refresh",ee),F.kill()},e.lockAxis=e.lockAxis!==!1,c=new Tn(e),c.iOS=eo,eo&&!m()&&m(1),eo&&Ze.ticker.add(jr),ce=c._dc,X=Ze.to(c,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:tM(m,m(),function(){return X.pause()})},onUpdate:Es,onComplete:ce.vars.onComplete}),c};Mt.sort=function(o){if(ui(o))return Pt.sort(o);var e=Nt.pageYOffset||0;return Mt.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+Nt.innerHeight}),Pt.sort(o||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Mt.observe=function(o){return new Tn(o)};Mt.normalizeScroll=function(o){if(typeof o>"u")return _i;if(o===!0&&_i)return _i.enable();if(o===!1){_i&&_i.kill(),_i=o;return}var e=o instanceof Tn?o:ST(o);return _i&&_i.target===e.target&&_i.kill(),oa(e.target)&&(_i=e),e};Mt.core={_getVelocityProp:Pm,_inputObserver:nM,_scrollers:Lt,_proxies:Zr,bridge:{ss:function(){Mr||la("scrollStart"),Mr=oi()},ref:function(){return si}}};WS()&&Ze.registerPlugin(Mt);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const t_="170",MT=0,Ax=1,ET=2,iM=1,wT=2,ms=3,xo=0,ki=1,xs=2,fo=0,cl=1,Cx=2,Rx=3,bx=4,km=5,ys=100,TT=101,AT=102,CT=103,RT=104,bT=200,Tu=201,PT=202,NT=203,zm=204,Bm=205,LT=206,DT=207,IT=208,UT=209,FT=210,OT=211,kT=212,zT=213,BT=214,Hm=0,Vm=1,Gm=2,yl=3,Wm=4,jm=5,Xm=6,Ym=7,rM=0,HT=1,VT=2,ho=0,GT=1,WT=2,jT=3,XT=4,YT=5,qT=6,$T=7,sM=300,Sl=301,Ml=302,qm=303,$m=304,bd=306,Km=1e3,Ko=1001,Zm=1002,Si=1003,KT=1004,Sf=1005,xr=1006,Pp=1007,Zo=1008,Jr=1009,oM=1010,aM=1011,Ku=1012,n_=1013,ua=1014,Kr=1015,Al=1016,i_=1017,r_=1018,El=1020,lM=35902,uM=1021,cM=1022,yr=1023,fM=1024,dM=1025,fl=1026,wl=1027,hM=1028,s_=1029,pM=1030,o_=1031,a_=1033,nd=33776,id=33777,rd=33778,sd=33779,Qm=35840,Jm=35841,eg=35842,tg=35843,ng=36196,ig=37492,rg=37496,sg=37808,og=37809,ag=37810,lg=37811,ug=37812,cg=37813,fg=37814,dg=37815,hg=37816,pg=37817,mg=37818,gg=37819,_g=37820,vg=37821,od=36492,xg=36494,yg=36495,mM=36283,Sg=36284,Mg=36285,Eg=36286,ZT=3200,QT=3201,JT=0,eA=1,to="",pr="srgb",Cl="srgb-linear",Pd="linear",Jt="srgb",Oa=7680,Px=519,tA=512,nA=513,iA=514,gM=515,rA=516,sA=517,oA=518,aA=519,Nx=35044,Lx="300 es",Ms=2e3,Sd=2001;class Rl{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let a=0,l=r.length;a<l;a++)r[a].call(this,e);e.target=null}}}const ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Np=Math.PI/180,wg=180/Math.PI;function Qu(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ii[o&255]+ii[o>>8&255]+ii[o>>16&255]+ii[o>>24&255]+"-"+ii[e&255]+ii[e>>8&255]+"-"+ii[e>>16&15|64]+ii[e>>24&255]+"-"+ii[t&63|128]+ii[t>>8&255]+"-"+ii[t>>16&255]+ii[t>>24&255]+ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]).toLowerCase()}function ai(o,e,t){return Math.max(e,Math.min(t,o))}function lA(o,e){return(o%e+e)%e}function Lp(o,e,t){return(1-t)*o+t*e}function hu(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Pi(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Wt{constructor(e=0,t=0){Wt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ai(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,l=this.y-e.y;return this.x=a*n-l*r+e.x,this.y=a*r+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rt{constructor(e,t,n,r,a,l,c,f,h){Rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,l,c,f,h)}set(e,t,n,r,a,l,c,f,h){const p=this.elements;return p[0]=e,p[1]=r,p[2]=c,p[3]=t,p[4]=a,p[5]=f,p[6]=n,p[7]=l,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,l=n[0],c=n[3],f=n[6],h=n[1],p=n[4],g=n[7],_=n[2],m=n[5],E=n[8],S=r[0],y=r[3],x=r[6],P=r[1],R=r[4],T=r[7],F=r[2],U=r[5],N=r[8];return a[0]=l*S+c*P+f*F,a[3]=l*y+c*R+f*U,a[6]=l*x+c*T+f*N,a[1]=h*S+p*P+g*F,a[4]=h*y+p*R+g*U,a[7]=h*x+p*T+g*N,a[2]=_*S+m*P+E*F,a[5]=_*y+m*R+E*U,a[8]=_*x+m*T+E*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],f=e[6],h=e[7],p=e[8];return t*l*p-t*c*h-n*a*p+n*c*f+r*a*h-r*l*f}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],f=e[6],h=e[7],p=e[8],g=p*l-c*h,_=c*f-p*a,m=h*a-l*f,E=t*g+n*_+r*m;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/E;return e[0]=g*S,e[1]=(r*h-p*n)*S,e[2]=(c*n-r*l)*S,e[3]=_*S,e[4]=(p*t-r*f)*S,e[5]=(r*a-c*t)*S,e[6]=m*S,e[7]=(n*f-h*t)*S,e[8]=(l*t-n*a)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,l,c){const f=Math.cos(a),h=Math.sin(a);return this.set(n*f,n*h,-n*(f*l+h*c)+l+e,-r*h,r*f,-r*(-h*l+f*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(Dp.makeScale(e,t)),this}rotate(e){return this.premultiply(Dp.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Dp=new Rt;function _M(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Md(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function uA(){const o=Md("canvas");return o.style.display="block",o}const Dx={};function Au(o){o in Dx||(Dx[o]=!0,console.warn(o))}function cA(o,e,t){return new Promise(function(n,r){function a(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:r();break;case o.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function fA(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function dA(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ht={enabled:!0,workingColorSpace:Cl,spaces:{},convert:function(o,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Jt&&(o.r=ws(o.r),o.g=ws(o.g),o.b=ws(o.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Jt&&(o.r=dl(o.r),o.g=dl(o.g),o.b=dl(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===to?Pd:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,t){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function ws(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function dl(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const Ix=[.64,.33,.3,.6,.15,.06],Ux=[.2126,.7152,.0722],Fx=[.3127,.329],Ox=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kx=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ht.define({[Cl]:{primaries:Ix,whitePoint:Fx,transfer:Pd,toXYZ:Ox,fromXYZ:kx,luminanceCoefficients:Ux,workingColorSpaceConfig:{unpackColorSpace:pr},outputColorSpaceConfig:{drawingBufferColorSpace:pr}},[pr]:{primaries:Ix,whitePoint:Fx,transfer:Jt,toXYZ:Ox,fromXYZ:kx,luminanceCoefficients:Ux,outputColorSpaceConfig:{drawingBufferColorSpace:pr}}});let ka;class hA{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ka===void 0&&(ka=Md("canvas")),ka.width=e.width,ka.height=e.height;const n=ka.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ka}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Md("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let l=0;l<a.length;l++)a[l]=ws(a[l]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ws(t[n]/255)*255):t[n]=ws(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let pA=0;class vM{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pA++}),this.uuid=Qu(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let l=0,c=r.length;l<c;l++)r[l].isDataTexture?a.push(Ip(r[l].image)):a.push(Ip(r[l]))}else a=Ip(r);n.url=a}return t||(e.images[this.uuid]=n),n}}function Ip(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?hA.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mA=0;class Mi extends Rl{constructor(e=Mi.DEFAULT_IMAGE,t=Mi.DEFAULT_MAPPING,n=Ko,r=Ko,a=xr,l=Zo,c=yr,f=Jr,h=Mi.DEFAULT_ANISOTROPY,p=to){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mA++}),this.uuid=Qu(),this.name="",this.source=new vM(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=l,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=f,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sM)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Km:e.x=e.x-Math.floor(e.x);break;case Ko:e.x=e.x<0?0:1;break;case Zm:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Km:e.y=e.y-Math.floor(e.y);break;case Ko:e.y=e.y<0?0:1;break;case Zm:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Mi.DEFAULT_IMAGE=null;Mi.DEFAULT_MAPPING=sM;Mi.DEFAULT_ANISOTROPY=1;class wn{constructor(e=0,t=0,n=0,r=1){wn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*r+l[12]*a,this.y=l[1]*t+l[5]*n+l[9]*r+l[13]*a,this.z=l[2]*t+l[6]*n+l[10]*r+l[14]*a,this.w=l[3]*t+l[7]*n+l[11]*r+l[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a;const f=e.elements,h=f[0],p=f[4],g=f[8],_=f[1],m=f[5],E=f[9],S=f[2],y=f[6],x=f[10];if(Math.abs(p-_)<.01&&Math.abs(g-S)<.01&&Math.abs(E-y)<.01){if(Math.abs(p+_)<.1&&Math.abs(g+S)<.1&&Math.abs(E+y)<.1&&Math.abs(h+m+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(h+1)/2,T=(m+1)/2,F=(x+1)/2,U=(p+_)/4,N=(g+S)/4,k=(E+y)/4;return R>T&&R>F?R<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(R),r=U/n,a=N/n):T>F?T<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(T),n=U/r,a=k/r):F<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(F),n=N/a,r=k/a),this.set(n,r,a,t),this}let P=Math.sqrt((y-E)*(y-E)+(g-S)*(g-S)+(_-p)*(_-p));return Math.abs(P)<.001&&(P=1),this.x=(y-E)/P,this.y=(g-S)/P,this.z=(_-p)/P,this.w=Math.acos((h+m+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gA extends Rl{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wn(0,0,e,t),this.scissorTest=!1,this.viewport=new wn(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Mi(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const l=n.count;for(let c=0;c<l;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new vM(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yo extends gA{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class xM extends Mi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Si,this.minFilter=Si,this.wrapR=Ko,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _A extends Mi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Si,this.minFilter=Si,this.wrapR=Ko,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ju{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,l,c){let f=n[r+0],h=n[r+1],p=n[r+2],g=n[r+3];const _=a[l+0],m=a[l+1],E=a[l+2],S=a[l+3];if(c===0){e[t+0]=f,e[t+1]=h,e[t+2]=p,e[t+3]=g;return}if(c===1){e[t+0]=_,e[t+1]=m,e[t+2]=E,e[t+3]=S;return}if(g!==S||f!==_||h!==m||p!==E){let y=1-c;const x=f*_+h*m+p*E+g*S,P=x>=0?1:-1,R=1-x*x;if(R>Number.EPSILON){const F=Math.sqrt(R),U=Math.atan2(F,x*P);y=Math.sin(y*U)/F,c=Math.sin(c*U)/F}const T=c*P;if(f=f*y+_*T,h=h*y+m*T,p=p*y+E*T,g=g*y+S*T,y===1-c){const F=1/Math.sqrt(f*f+h*h+p*p+g*g);f*=F,h*=F,p*=F,g*=F}}e[t]=f,e[t+1]=h,e[t+2]=p,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,r,a,l){const c=n[r],f=n[r+1],h=n[r+2],p=n[r+3],g=a[l],_=a[l+1],m=a[l+2],E=a[l+3];return e[t]=c*E+p*g+f*m-h*_,e[t+1]=f*E+p*_+h*g-c*m,e[t+2]=h*E+p*m+c*_-f*g,e[t+3]=p*E-c*g-f*_-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,a=e._z,l=e._order,c=Math.cos,f=Math.sin,h=c(n/2),p=c(r/2),g=c(a/2),_=f(n/2),m=f(r/2),E=f(a/2);switch(l){case"XYZ":this._x=_*p*g+h*m*E,this._y=h*m*g-_*p*E,this._z=h*p*E+_*m*g,this._w=h*p*g-_*m*E;break;case"YXZ":this._x=_*p*g+h*m*E,this._y=h*m*g-_*p*E,this._z=h*p*E-_*m*g,this._w=h*p*g+_*m*E;break;case"ZXY":this._x=_*p*g-h*m*E,this._y=h*m*g+_*p*E,this._z=h*p*E+_*m*g,this._w=h*p*g-_*m*E;break;case"ZYX":this._x=_*p*g-h*m*E,this._y=h*m*g+_*p*E,this._z=h*p*E-_*m*g,this._w=h*p*g+_*m*E;break;case"YZX":this._x=_*p*g+h*m*E,this._y=h*m*g+_*p*E,this._z=h*p*E-_*m*g,this._w=h*p*g-_*m*E;break;case"XZY":this._x=_*p*g-h*m*E,this._y=h*m*g-_*p*E,this._z=h*p*E+_*m*g,this._w=h*p*g+_*m*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],a=t[8],l=t[1],c=t[5],f=t[9],h=t[2],p=t[6],g=t[10],_=n+c+g;if(_>0){const m=.5/Math.sqrt(_+1);this._w=.25/m,this._x=(p-f)*m,this._y=(a-h)*m,this._z=(l-r)*m}else if(n>c&&n>g){const m=2*Math.sqrt(1+n-c-g);this._w=(p-f)/m,this._x=.25*m,this._y=(r+l)/m,this._z=(a+h)/m}else if(c>g){const m=2*Math.sqrt(1+c-n-g);this._w=(a-h)/m,this._x=(r+l)/m,this._y=.25*m,this._z=(f+p)/m}else{const m=2*Math.sqrt(1+g-n-c);this._w=(l-r)/m,this._x=(a+h)/m,this._y=(f+p)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ai(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,a=e._z,l=e._w,c=t._x,f=t._y,h=t._z,p=t._w;return this._x=n*p+l*c+r*h-a*f,this._y=r*p+l*f+a*c-n*h,this._z=a*p+l*h+n*f-r*c,this._w=l*p-n*c-r*f-a*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,a=this._z,l=this._w;let c=l*e._w+n*e._x+r*e._y+a*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=l,this._x=n,this._y=r,this._z=a,this;const f=1-c*c;if(f<=Number.EPSILON){const m=1-t;return this._w=m*l+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*a+t*this._z,this.normalize(),this}const h=Math.sqrt(f),p=Math.atan2(h,c),g=Math.sin((1-t)*p)/h,_=Math.sin(t*p)/h;return this._w=l*g+this._w*_,this._x=n*g+this._x*_,this._y=r*g+this._y*_,this._z=a*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ue{constructor(e=0,t=0,n=0){ue.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zx.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zx.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=e.elements,l=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*l,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*l,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*l,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,a=e.x,l=e.y,c=e.z,f=e.w,h=2*(l*r-c*n),p=2*(c*t-a*r),g=2*(a*n-l*t);return this.x=t+f*h+l*g-c*p,this.y=n+f*p+c*h-a*g,this.z=r+f*g+a*p-l*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,a=e.z,l=t.x,c=t.y,f=t.z;return this.x=r*f-a*c,this.y=a*l-n*f,this.z=n*c-r*l,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Up.copy(this).projectOnVector(e),this.sub(Up)}reflect(e){return this.sub(Up.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ai(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Up=new ue,zx=new Ju;class ec{constructor(e=new ue(1/0,1/0,1/0),t=new ue(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Lr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Lr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Lr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let l=0,c=a.count;l<c;l++)e.isMesh===!0?e.getVertexPosition(l,Lr):Lr.fromBufferAttribute(a,l),Lr.applyMatrix4(e.matrixWorld),this.expandByPoint(Lr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mf.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mf.copy(n.boundingBox)),Mf.applyMatrix4(e.matrixWorld),this.union(Mf)}const r=e.children;for(let a=0,l=r.length;a<l;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Lr),Lr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pu),Ef.subVectors(this.max,pu),za.subVectors(e.a,pu),Ba.subVectors(e.b,pu),Ha.subVectors(e.c,pu),qs.subVectors(Ba,za),$s.subVectors(Ha,Ba),Fo.subVectors(za,Ha);let t=[0,-qs.z,qs.y,0,-$s.z,$s.y,0,-Fo.z,Fo.y,qs.z,0,-qs.x,$s.z,0,-$s.x,Fo.z,0,-Fo.x,-qs.y,qs.x,0,-$s.y,$s.x,0,-Fo.y,Fo.x,0];return!Fp(t,za,Ba,Ha,Ef)||(t=[1,0,0,0,1,0,0,0,1],!Fp(t,za,Ba,Ha,Ef))?!1:(wf.crossVectors(qs,$s),t=[wf.x,wf.y,wf.z],Fp(t,za,Ba,Ha,Ef))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Lr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Lr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const cs=[new ue,new ue,new ue,new ue,new ue,new ue,new ue,new ue],Lr=new ue,Mf=new ec,za=new ue,Ba=new ue,Ha=new ue,qs=new ue,$s=new ue,Fo=new ue,pu=new ue,Ef=new ue,wf=new ue,Oo=new ue;function Fp(o,e,t,n,r){for(let a=0,l=o.length-3;a<=l;a+=3){Oo.fromArray(o,a);const c=r.x*Math.abs(Oo.x)+r.y*Math.abs(Oo.y)+r.z*Math.abs(Oo.z),f=e.dot(Oo),h=t.dot(Oo),p=n.dot(Oo);if(Math.max(-Math.max(f,h,p),Math.min(f,h,p))>c)return!1}return!0}const vA=new ec,mu=new ue,Op=new ue;class bl{constructor(e=new ue,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):vA.setFromPoints(e).getCenter(n);let r=0;for(let a=0,l=e.length;a<l;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mu.subVectors(e,this.center);const t=mu.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(mu,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Op.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mu.copy(e.center).add(Op)),this.expandByPoint(mu.copy(e.center).sub(Op))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fs=new ue,kp=new ue,Tf=new ue,Ks=new ue,zp=new ue,Af=new ue,Bp=new ue;class yM{constructor(e=new ue,t=new ue(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fs.copy(this.origin).addScaledVector(this.direction,t),fs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){kp.copy(e).add(t).multiplyScalar(.5),Tf.copy(t).sub(e).normalize(),Ks.copy(this.origin).sub(kp);const a=e.distanceTo(t)*.5,l=-this.direction.dot(Tf),c=Ks.dot(this.direction),f=-Ks.dot(Tf),h=Ks.lengthSq(),p=Math.abs(1-l*l);let g,_,m,E;if(p>0)if(g=l*f-c,_=l*c-f,E=a*p,g>=0)if(_>=-E)if(_<=E){const S=1/p;g*=S,_*=S,m=g*(g+l*_+2*c)+_*(l*g+_+2*f)+h}else _=a,g=Math.max(0,-(l*_+c)),m=-g*g+_*(_+2*f)+h;else _=-a,g=Math.max(0,-(l*_+c)),m=-g*g+_*(_+2*f)+h;else _<=-E?(g=Math.max(0,-(-l*a+c)),_=g>0?-a:Math.min(Math.max(-a,-f),a),m=-g*g+_*(_+2*f)+h):_<=E?(g=0,_=Math.min(Math.max(-a,-f),a),m=_*(_+2*f)+h):(g=Math.max(0,-(l*a+c)),_=g>0?a:Math.min(Math.max(-a,-f),a),m=-g*g+_*(_+2*f)+h);else _=l>0?-a:a,g=Math.max(0,-(l*_+c)),m=-g*g+_*(_+2*f)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(kp).addScaledVector(Tf,_),m}intersectSphere(e,t){fs.subVectors(e.center,this.origin);const n=fs.dot(this.direction),r=fs.dot(fs)-n*n,a=e.radius*e.radius;if(r>a)return null;const l=Math.sqrt(a-r),c=n-l,f=n+l;return f<0?null:c<0?this.at(f,t):this.at(c,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,l,c,f;const h=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,_=this.origin;return h>=0?(n=(e.min.x-_.x)*h,r=(e.max.x-_.x)*h):(n=(e.max.x-_.x)*h,r=(e.min.x-_.x)*h),p>=0?(a=(e.min.y-_.y)*p,l=(e.max.y-_.y)*p):(a=(e.max.y-_.y)*p,l=(e.min.y-_.y)*p),n>l||a>r||((a>n||isNaN(n))&&(n=a),(l<r||isNaN(r))&&(r=l),g>=0?(c=(e.min.z-_.z)*g,f=(e.max.z-_.z)*g):(c=(e.max.z-_.z)*g,f=(e.min.z-_.z)*g),n>f||c>r)||((c>n||n!==n)&&(n=c),(f<r||r!==r)&&(r=f),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fs)!==null}intersectTriangle(e,t,n,r,a){zp.subVectors(t,e),Af.subVectors(n,e),Bp.crossVectors(zp,Af);let l=this.direction.dot(Bp),c;if(l>0){if(r)return null;c=1}else if(l<0)c=-1,l=-l;else return null;Ks.subVectors(this.origin,e);const f=c*this.direction.dot(Af.crossVectors(Ks,Af));if(f<0)return null;const h=c*this.direction.dot(zp.cross(Ks));if(h<0||f+h>l)return null;const p=-c*Ks.dot(Bp);return p<0?null:this.at(p/l,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xn{constructor(e,t,n,r,a,l,c,f,h,p,g,_,m,E,S,y){xn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,l,c,f,h,p,g,_,m,E,S,y)}set(e,t,n,r,a,l,c,f,h,p,g,_,m,E,S,y){const x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=a,x[5]=l,x[9]=c,x[13]=f,x[2]=h,x[6]=p,x[10]=g,x[14]=_,x[3]=m,x[7]=E,x[11]=S,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xn().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Va.setFromMatrixColumn(e,0).length(),a=1/Va.setFromMatrixColumn(e,1).length(),l=1/Va.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,a=e.z,l=Math.cos(n),c=Math.sin(n),f=Math.cos(r),h=Math.sin(r),p=Math.cos(a),g=Math.sin(a);if(e.order==="XYZ"){const _=l*p,m=l*g,E=c*p,S=c*g;t[0]=f*p,t[4]=-f*g,t[8]=h,t[1]=m+E*h,t[5]=_-S*h,t[9]=-c*f,t[2]=S-_*h,t[6]=E+m*h,t[10]=l*f}else if(e.order==="YXZ"){const _=f*p,m=f*g,E=h*p,S=h*g;t[0]=_+S*c,t[4]=E*c-m,t[8]=l*h,t[1]=l*g,t[5]=l*p,t[9]=-c,t[2]=m*c-E,t[6]=S+_*c,t[10]=l*f}else if(e.order==="ZXY"){const _=f*p,m=f*g,E=h*p,S=h*g;t[0]=_-S*c,t[4]=-l*g,t[8]=E+m*c,t[1]=m+E*c,t[5]=l*p,t[9]=S-_*c,t[2]=-l*h,t[6]=c,t[10]=l*f}else if(e.order==="ZYX"){const _=l*p,m=l*g,E=c*p,S=c*g;t[0]=f*p,t[4]=E*h-m,t[8]=_*h+S,t[1]=f*g,t[5]=S*h+_,t[9]=m*h-E,t[2]=-h,t[6]=c*f,t[10]=l*f}else if(e.order==="YZX"){const _=l*f,m=l*h,E=c*f,S=c*h;t[0]=f*p,t[4]=S-_*g,t[8]=E*g+m,t[1]=g,t[5]=l*p,t[9]=-c*p,t[2]=-h*p,t[6]=m*g+E,t[10]=_-S*g}else if(e.order==="XZY"){const _=l*f,m=l*h,E=c*f,S=c*h;t[0]=f*p,t[4]=-g,t[8]=h*p,t[1]=_*g+S,t[5]=l*p,t[9]=m*g-E,t[2]=E*g-m,t[6]=c*p,t[10]=S*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xA,e,yA)}lookAt(e,t,n){const r=this.elements;return ji.subVectors(e,t),ji.lengthSq()===0&&(ji.z=1),ji.normalize(),Zs.crossVectors(n,ji),Zs.lengthSq()===0&&(Math.abs(n.z)===1?ji.x+=1e-4:ji.z+=1e-4,ji.normalize(),Zs.crossVectors(n,ji)),Zs.normalize(),Cf.crossVectors(ji,Zs),r[0]=Zs.x,r[4]=Cf.x,r[8]=ji.x,r[1]=Zs.y,r[5]=Cf.y,r[9]=ji.y,r[2]=Zs.z,r[6]=Cf.z,r[10]=ji.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,l=n[0],c=n[4],f=n[8],h=n[12],p=n[1],g=n[5],_=n[9],m=n[13],E=n[2],S=n[6],y=n[10],x=n[14],P=n[3],R=n[7],T=n[11],F=n[15],U=r[0],N=r[4],k=r[8],b=r[12],A=r[1],H=r[5],X=r[9],K=r[13],se=r[2],ce=r[6],ee=r[10],J=r[14],V=r[3],le=r[7],I=r[11],z=r[15];return a[0]=l*U+c*A+f*se+h*V,a[4]=l*N+c*H+f*ce+h*le,a[8]=l*k+c*X+f*ee+h*I,a[12]=l*b+c*K+f*J+h*z,a[1]=p*U+g*A+_*se+m*V,a[5]=p*N+g*H+_*ce+m*le,a[9]=p*k+g*X+_*ee+m*I,a[13]=p*b+g*K+_*J+m*z,a[2]=E*U+S*A+y*se+x*V,a[6]=E*N+S*H+y*ce+x*le,a[10]=E*k+S*X+y*ee+x*I,a[14]=E*b+S*K+y*J+x*z,a[3]=P*U+R*A+T*se+F*V,a[7]=P*N+R*H+T*ce+F*le,a[11]=P*k+R*X+T*ee+F*I,a[15]=P*b+R*K+T*J+F*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],l=e[1],c=e[5],f=e[9],h=e[13],p=e[2],g=e[6],_=e[10],m=e[14],E=e[3],S=e[7],y=e[11],x=e[15];return E*(+a*f*g-r*h*g-a*c*_+n*h*_+r*c*m-n*f*m)+S*(+t*f*m-t*h*_+a*l*_-r*l*m+r*h*p-a*f*p)+y*(+t*h*g-t*c*m-a*l*g+n*l*m+a*c*p-n*h*p)+x*(-r*c*p-t*f*g+t*c*_+r*l*g-n*l*_+n*f*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],f=e[6],h=e[7],p=e[8],g=e[9],_=e[10],m=e[11],E=e[12],S=e[13],y=e[14],x=e[15],P=g*y*h-S*_*h+S*f*m-c*y*m-g*f*x+c*_*x,R=E*_*h-p*y*h-E*f*m+l*y*m+p*f*x-l*_*x,T=p*S*h-E*g*h+E*c*m-l*S*m-p*c*x+l*g*x,F=E*g*f-p*S*f-E*c*_+l*S*_+p*c*y-l*g*y,U=t*P+n*R+r*T+a*F;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/U;return e[0]=P*N,e[1]=(S*_*a-g*y*a-S*r*m+n*y*m+g*r*x-n*_*x)*N,e[2]=(c*y*a-S*f*a+S*r*h-n*y*h-c*r*x+n*f*x)*N,e[3]=(g*f*a-c*_*a-g*r*h+n*_*h+c*r*m-n*f*m)*N,e[4]=R*N,e[5]=(p*y*a-E*_*a+E*r*m-t*y*m-p*r*x+t*_*x)*N,e[6]=(E*f*a-l*y*a-E*r*h+t*y*h+l*r*x-t*f*x)*N,e[7]=(l*_*a-p*f*a+p*r*h-t*_*h-l*r*m+t*f*m)*N,e[8]=T*N,e[9]=(E*g*a-p*S*a-E*n*m+t*S*m+p*n*x-t*g*x)*N,e[10]=(l*S*a-E*c*a+E*n*h-t*S*h-l*n*x+t*c*x)*N,e[11]=(p*c*a-l*g*a-p*n*h+t*g*h+l*n*m-t*c*m)*N,e[12]=F*N,e[13]=(p*S*r-E*g*r+E*n*_-t*S*_-p*n*y+t*g*y)*N,e[14]=(E*c*r-l*S*r-E*n*f+t*S*f+l*n*y-t*c*y)*N,e[15]=(l*g*r-p*c*r+p*n*f-t*g*f-l*n*_+t*c*_)*N,this}scale(e){const t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),a=1-n,l=e.x,c=e.y,f=e.z,h=a*l,p=a*c;return this.set(h*l+n,h*c-r*f,h*f+r*c,0,h*c+r*f,p*c+n,p*f-r*l,0,h*f-r*c,p*f+r*l,a*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,l){return this.set(1,n,a,0,e,1,l,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,a=t._x,l=t._y,c=t._z,f=t._w,h=a+a,p=l+l,g=c+c,_=a*h,m=a*p,E=a*g,S=l*p,y=l*g,x=c*g,P=f*h,R=f*p,T=f*g,F=n.x,U=n.y,N=n.z;return r[0]=(1-(S+x))*F,r[1]=(m+T)*F,r[2]=(E-R)*F,r[3]=0,r[4]=(m-T)*U,r[5]=(1-(_+x))*U,r[6]=(y+P)*U,r[7]=0,r[8]=(E+R)*N,r[9]=(y-P)*N,r[10]=(1-(_+S))*N,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let a=Va.set(r[0],r[1],r[2]).length();const l=Va.set(r[4],r[5],r[6]).length(),c=Va.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],Dr.copy(this);const h=1/a,p=1/l,g=1/c;return Dr.elements[0]*=h,Dr.elements[1]*=h,Dr.elements[2]*=h,Dr.elements[4]*=p,Dr.elements[5]*=p,Dr.elements[6]*=p,Dr.elements[8]*=g,Dr.elements[9]*=g,Dr.elements[10]*=g,t.setFromRotationMatrix(Dr),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,r,a,l,c=Ms){const f=this.elements,h=2*a/(t-e),p=2*a/(n-r),g=(t+e)/(t-e),_=(n+r)/(n-r);let m,E;if(c===Ms)m=-(l+a)/(l-a),E=-2*l*a/(l-a);else if(c===Sd)m=-l/(l-a),E=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return f[0]=h,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=p,f[9]=_,f[13]=0,f[2]=0,f[6]=0,f[10]=m,f[14]=E,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,r,a,l,c=Ms){const f=this.elements,h=1/(t-e),p=1/(n-r),g=1/(l-a),_=(t+e)*h,m=(n+r)*p;let E,S;if(c===Ms)E=(l+a)*g,S=-2*g;else if(c===Sd)E=a*g,S=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return f[0]=2*h,f[4]=0,f[8]=0,f[12]=-_,f[1]=0,f[5]=2*p,f[9]=0,f[13]=-m,f[2]=0,f[6]=0,f[10]=S,f[14]=-E,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Va=new ue,Dr=new xn,xA=new ue(0,0,0),yA=new ue(1,1,1),Zs=new ue,Cf=new ue,ji=new ue,Bx=new xn,Hx=new Ju;class Cs{constructor(e=0,t=0,n=0,r=Cs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,a=r[0],l=r[4],c=r[8],f=r[1],h=r[5],p=r[9],g=r[2],_=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(ai(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,m),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(_,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ai(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(f,h)):(this._y=Math.atan2(-g,a),this._z=0);break;case"ZXY":this._x=Math.asin(ai(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,m),this._z=Math.atan2(-l,h)):(this._y=0,this._z=Math.atan2(f,a));break;case"ZYX":this._y=Math.asin(-ai(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,m),this._z=Math.atan2(f,a)):(this._x=0,this._z=Math.atan2(-l,h));break;case"YZX":this._z=Math.asin(ai(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-g,a)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-ai(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(_,h),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-p,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bx,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hx.setFromEuler(this),this.setFromQuaternion(Hx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cs.DEFAULT_ORDER="XYZ";class SM{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let SA=0;const Vx=new ue,Ga=new Ju,ds=new xn,Rf=new ue,gu=new ue,MA=new ue,EA=new Ju,Gx=new ue(1,0,0),Wx=new ue(0,1,0),jx=new ue(0,0,1),Xx={type:"added"},wA={type:"removed"},Wa={type:"childadded",child:null},Hp={type:"childremoved",child:null};class zi extends Rl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:SA++}),this.uuid=Qu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zi.DEFAULT_UP.clone();const e=new ue,t=new Cs,n=new Ju,r=new ue(1,1,1);function a(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xn},normalMatrix:{value:new Rt}}),this.matrix=new xn,this.matrixWorld=new xn,this.matrixAutoUpdate=zi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new SM,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ga.setFromAxisAngle(e,t),this.quaternion.multiply(Ga),this}rotateOnWorldAxis(e,t){return Ga.setFromAxisAngle(e,t),this.quaternion.premultiply(Ga),this}rotateX(e){return this.rotateOnAxis(Gx,e)}rotateY(e){return this.rotateOnAxis(Wx,e)}rotateZ(e){return this.rotateOnAxis(jx,e)}translateOnAxis(e,t){return Vx.copy(e).applyQuaternion(this.quaternion),this.position.add(Vx.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gx,e)}translateY(e){return this.translateOnAxis(Wx,e)}translateZ(e){return this.translateOnAxis(jx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rf.copy(e):Rf.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),gu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(gu,Rf,this.up):ds.lookAt(Rf,gu,this.up),this.quaternion.setFromRotationMatrix(ds),r&&(ds.extractRotation(r.matrixWorld),Ga.setFromRotationMatrix(ds),this.quaternion.premultiply(Ga.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xx),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wA),Hp.child=e,this.dispatchEvent(Hp),Hp.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xx),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gu,e,MA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gu,EA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(c,f){return c[f.uuid]===void 0&&(c[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const f=c.shapes;if(Array.isArray(f))for(let h=0,p=f.length;h<p;h++){const g=f[h];a(e.shapes,g)}else a(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let f=0,h=this.material.length;f<h;f++)c.push(a(e.materials,this.material[f]));r.material=c}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){const f=this.animations[c];r.animations.push(a(e.animations,f))}}if(t){const c=l(e.geometries),f=l(e.materials),h=l(e.textures),p=l(e.images),g=l(e.shapes),_=l(e.skeletons),m=l(e.animations),E=l(e.nodes);c.length>0&&(n.geometries=c),f.length>0&&(n.materials=f),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),_.length>0&&(n.skeletons=_),m.length>0&&(n.animations=m),E.length>0&&(n.nodes=E)}return n.object=r,n;function l(c){const f=[];for(const h in c){const p=c[h];delete p.metadata,f.push(p)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}zi.DEFAULT_UP=new ue(0,1,0);zi.DEFAULT_MATRIX_AUTO_UPDATE=!0;zi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ir=new ue,hs=new ue,Vp=new ue,ps=new ue,ja=new ue,Xa=new ue,Yx=new ue,Gp=new ue,Wp=new ue,jp=new ue,Xp=new wn,Yp=new wn,qp=new wn;class kr{constructor(e=new ue,t=new ue,n=new ue){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ir.subVectors(e,t),r.cross(Ir);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){Ir.subVectors(r,t),hs.subVectors(n,t),Vp.subVectors(e,t);const l=Ir.dot(Ir),c=Ir.dot(hs),f=Ir.dot(Vp),h=hs.dot(hs),p=hs.dot(Vp),g=l*h-c*c;if(g===0)return a.set(0,0,0),null;const _=1/g,m=(h*f-c*p)*_,E=(l*p-c*f)*_;return a.set(1-m-E,E,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,n,r,a,l,c,f){return this.getBarycoord(e,t,n,r,ps)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(a,ps.x),f.addScaledVector(l,ps.y),f.addScaledVector(c,ps.z),f)}static getInterpolatedAttribute(e,t,n,r,a,l){return Xp.setScalar(0),Yp.setScalar(0),qp.setScalar(0),Xp.fromBufferAttribute(e,t),Yp.fromBufferAttribute(e,n),qp.fromBufferAttribute(e,r),l.setScalar(0),l.addScaledVector(Xp,a.x),l.addScaledVector(Yp,a.y),l.addScaledVector(qp,a.z),l}static isFrontFacing(e,t,n,r){return Ir.subVectors(n,t),hs.subVectors(e,t),Ir.cross(hs).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ir.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Ir.cross(hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return kr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return kr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return kr.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return kr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return kr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,a=this.c;let l,c;ja.subVectors(r,n),Xa.subVectors(a,n),Gp.subVectors(e,n);const f=ja.dot(Gp),h=Xa.dot(Gp);if(f<=0&&h<=0)return t.copy(n);Wp.subVectors(e,r);const p=ja.dot(Wp),g=Xa.dot(Wp);if(p>=0&&g<=p)return t.copy(r);const _=f*g-p*h;if(_<=0&&f>=0&&p<=0)return l=f/(f-p),t.copy(n).addScaledVector(ja,l);jp.subVectors(e,a);const m=ja.dot(jp),E=Xa.dot(jp);if(E>=0&&m<=E)return t.copy(a);const S=m*h-f*E;if(S<=0&&h>=0&&E<=0)return c=h/(h-E),t.copy(n).addScaledVector(Xa,c);const y=p*E-m*g;if(y<=0&&g-p>=0&&m-E>=0)return Yx.subVectors(a,r),c=(g-p)/(g-p+(m-E)),t.copy(r).addScaledVector(Yx,c);const x=1/(y+S+_);return l=S*x,c=_*x,t.copy(n).addScaledVector(ja,l).addScaledVector(Xa,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const MM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qs={h:0,s:0,l:0},bf={h:0,s:0,l:0};function $p(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class Zt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ht.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ht.workingColorSpace){if(e=lA(e,1),t=ai(t,0,1),n=ai(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,l=2*n-a;this.r=$p(l,a,e+1/3),this.g=$p(l,a,e),this.b=$p(l,a,e-1/3)}return Ht.toWorkingColorSpace(this,r),this}setStyle(e,t=pr){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const l=r[1],c=r[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pr){const n=MM[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}copyLinearToSRGB(e){return this.r=dl(e.r),this.g=dl(e.g),this.b=dl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pr){return Ht.fromWorkingColorSpace(ri.copy(this),e),Math.round(ai(ri.r*255,0,255))*65536+Math.round(ai(ri.g*255,0,255))*256+Math.round(ai(ri.b*255,0,255))}getHexString(e=pr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.fromWorkingColorSpace(ri.copy(this),t);const n=ri.r,r=ri.g,a=ri.b,l=Math.max(n,r,a),c=Math.min(n,r,a);let f,h;const p=(c+l)/2;if(c===l)f=0,h=0;else{const g=l-c;switch(h=p<=.5?g/(l+c):g/(2-l-c),l){case n:f=(r-a)/g+(r<a?6:0);break;case r:f=(a-n)/g+2;break;case a:f=(n-r)/g+4;break}f/=6}return e.h=f,e.s=h,e.l=p,e}getRGB(e,t=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(ri.copy(this),t),e.r=ri.r,e.g=ri.g,e.b=ri.b,e}getStyle(e=pr){Ht.fromWorkingColorSpace(ri.copy(this),e);const t=ri.r,n=ri.g,r=ri.b;return e!==pr?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Qs),this.setHSL(Qs.h+e,Qs.s+t,Qs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qs),e.getHSL(bf);const n=Lp(Qs.h,bf.h,t),r=Lp(Qs.s,bf.s,t),a=Lp(Qs.l,bf.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ri=new Zt;Zt.NAMES=MM;let TA=0;class tc extends Rl{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:TA++}),this.uuid=Qu(),this.name="",this.blending=cl,this.side=xo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zm,this.blendDst=Bm,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=yl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Px,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cl&&(n.blending=this.blending),this.side!==xo&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zm&&(n.blendSrc=this.blendSrc),this.blendDst!==Bm&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yl&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Px&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oa&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oa&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oa&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}if(t){const a=r(e.textures),l=r(e.images);a.length>0&&(n.textures=a),l.length>0&&(n.images=l)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class EM extends tc{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.combine=rM,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Cn=new ue,Pf=new Wt;class En{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nx,this.updateRanges=[],this.gpuType=Kr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pf.fromBufferAttribute(this,t),Pf.applyMatrix3(e),this.setXY(t,Pf.x,Pf.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix3(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hu(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pi(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hu(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hu(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hu(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hu(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pi(t,this.array),n=Pi(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Pi(t,this.array),n=Pi(n,this.array),r=Pi(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=Pi(t,this.array),n=Pi(n,this.array),r=Pi(r,this.array),a=Pi(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nx&&(e.usage=this.usage),e}}class wM extends En{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class TM extends En{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class sa extends En{constructor(e,t,n){super(new Float32Array(e),t,n)}}let AA=0;const fr=new xn,Kp=new zi,Ya=new ue,Xi=new ec,_u=new ec,Hn=new ue;class Er extends Rl{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:AA++}),this.uuid=Qu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_M(e)?TM:wM)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Rt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fr.makeRotationFromQuaternion(e),this.applyMatrix4(fr),this}rotateX(e){return fr.makeRotationX(e),this.applyMatrix4(fr),this}rotateY(e){return fr.makeRotationY(e),this.applyMatrix4(fr),this}rotateZ(e){return fr.makeRotationZ(e),this.applyMatrix4(fr),this}translate(e,t,n){return fr.makeTranslation(e,t,n),this.applyMatrix4(fr),this}scale(e,t,n){return fr.makeScale(e,t,n),this.applyMatrix4(fr),this}lookAt(e){return Kp.lookAt(e),Kp.updateMatrix(),this.applyMatrix4(Kp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ya).negate(),this.translate(Ya.x,Ya.y,Ya.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,a=e.length;r<a;r++){const l=e[r];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new sa(n,3))}else{for(let n=0,r=t.count;n<r;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ec);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ue(-1/0,-1/0,-1/0),new ue(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const a=t[n];Xi.setFromBufferAttribute(a),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,Xi.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,Xi.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(Xi.min),this.boundingBox.expandByPoint(Xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ue,1/0);return}if(e){const n=this.boundingSphere.center;if(Xi.setFromBufferAttribute(e),t)for(let a=0,l=t.length;a<l;a++){const c=t[a];_u.setFromBufferAttribute(c),this.morphTargetsRelative?(Hn.addVectors(Xi.min,_u.min),Xi.expandByPoint(Hn),Hn.addVectors(Xi.max,_u.max),Xi.expandByPoint(Hn)):(Xi.expandByPoint(_u.min),Xi.expandByPoint(_u.max))}Xi.getCenter(n);let r=0;for(let a=0,l=e.count;a<l;a++)Hn.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Hn));if(t)for(let a=0,l=t.length;a<l;a++){const c=t[a],f=this.morphTargetsRelative;for(let h=0,p=c.count;h<p;h++)Hn.fromBufferAttribute(c,h),f&&(Ya.fromBufferAttribute(e,h),Hn.add(Ya)),r=Math.max(r,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*n.count),4));const l=this.getAttribute("tangent"),c=[],f=[];for(let k=0;k<n.count;k++)c[k]=new ue,f[k]=new ue;const h=new ue,p=new ue,g=new ue,_=new Wt,m=new Wt,E=new Wt,S=new ue,y=new ue;function x(k,b,A){h.fromBufferAttribute(n,k),p.fromBufferAttribute(n,b),g.fromBufferAttribute(n,A),_.fromBufferAttribute(a,k),m.fromBufferAttribute(a,b),E.fromBufferAttribute(a,A),p.sub(h),g.sub(h),m.sub(_),E.sub(_);const H=1/(m.x*E.y-E.x*m.y);isFinite(H)&&(S.copy(p).multiplyScalar(E.y).addScaledVector(g,-m.y).multiplyScalar(H),y.copy(g).multiplyScalar(m.x).addScaledVector(p,-E.x).multiplyScalar(H),c[k].add(S),c[b].add(S),c[A].add(S),f[k].add(y),f[b].add(y),f[A].add(y))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let k=0,b=P.length;k<b;++k){const A=P[k],H=A.start,X=A.count;for(let K=H,se=H+X;K<se;K+=3)x(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const R=new ue,T=new ue,F=new ue,U=new ue;function N(k){F.fromBufferAttribute(r,k),U.copy(F);const b=c[k];R.copy(b),R.sub(F.multiplyScalar(F.dot(b))).normalize(),T.crossVectors(U,b);const H=T.dot(f[k])<0?-1:1;l.setXYZW(k,R.x,R.y,R.z,H)}for(let k=0,b=P.length;k<b;++k){const A=P[k],H=A.start,X=A.count;for(let K=H,se=H+X;K<se;K+=3)N(e.getX(K+0)),N(e.getX(K+1)),N(e.getX(K+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,m=n.count;_<m;_++)n.setXYZ(_,0,0,0);const r=new ue,a=new ue,l=new ue,c=new ue,f=new ue,h=new ue,p=new ue,g=new ue;if(e)for(let _=0,m=e.count;_<m;_+=3){const E=e.getX(_+0),S=e.getX(_+1),y=e.getX(_+2);r.fromBufferAttribute(t,E),a.fromBufferAttribute(t,S),l.fromBufferAttribute(t,y),p.subVectors(l,a),g.subVectors(r,a),p.cross(g),c.fromBufferAttribute(n,E),f.fromBufferAttribute(n,S),h.fromBufferAttribute(n,y),c.add(p),f.add(p),h.add(p),n.setXYZ(E,c.x,c.y,c.z),n.setXYZ(S,f.x,f.y,f.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let _=0,m=t.count;_<m;_+=3)r.fromBufferAttribute(t,_+0),a.fromBufferAttribute(t,_+1),l.fromBufferAttribute(t,_+2),p.subVectors(l,a),g.subVectors(r,a),p.cross(g),n.setXYZ(_+0,p.x,p.y,p.z),n.setXYZ(_+1,p.x,p.y,p.z),n.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(c,f){const h=c.array,p=c.itemSize,g=c.normalized,_=new h.constructor(f.length*p);let m=0,E=0;for(let S=0,y=f.length;S<y;S++){c.isInterleavedBufferAttribute?m=f[S]*c.data.stride+c.offset:m=f[S]*p;for(let x=0;x<p;x++)_[E++]=h[m++]}return new En(_,p,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Er,n=this.index.array,r=this.attributes;for(const c in r){const f=r[c],h=e(f,n);t.setAttribute(c,h)}const a=this.morphAttributes;for(const c in a){const f=[],h=a[c];for(let p=0,g=h.length;p<g;p++){const _=h[p],m=e(_,n);f.push(m)}t.morphAttributes[c]=f}t.morphTargetsRelative=this.morphTargetsRelative;const l=this.groups;for(let c=0,f=l.length;c<f;c++){const h=l[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const h in f)f[h]!==void 0&&(e[h]=f[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const f in n){const h=n[f];e.data.attributes[f]=h.toJSON(e.data)}const r={};let a=!1;for(const f in this.morphAttributes){const h=this.morphAttributes[f],p=[];for(let g=0,_=h.length;g<_;g++){const m=h[g];p.push(m.toJSON(e.data))}p.length>0&&(r[f]=p,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const h in r){const p=r[h];this.setAttribute(h,p.clone(t))}const a=e.morphAttributes;for(const h in a){const p=[],g=a[h];for(let _=0,m=g.length;_<m;_++)p.push(g[_].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const l=e.groups;for(let h=0,p=l.length;h<p;h++){const g=l[h];this.addGroup(g.start,g.count,g.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qx=new xn,ko=new yM,Nf=new bl,$x=new ue,Lf=new ue,Df=new ue,If=new ue,Zp=new ue,Uf=new ue,Kx=new ue,Ff=new ue;class Sr extends zi{constructor(e=new Er,t=new EM){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){const c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,l=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(a&&c){Uf.set(0,0,0);for(let f=0,h=a.length;f<h;f++){const p=c[f],g=a[f];p!==0&&(Zp.fromBufferAttribute(g,e),l?Uf.addScaledVector(Zp,p):Uf.addScaledVector(Zp.sub(t),p))}t.add(Uf)}return t}raycast(e,t){const n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nf.copy(n.boundingSphere),Nf.applyMatrix4(a),ko.copy(e.ray).recast(e.near),!(Nf.containsPoint(ko.origin)===!1&&(ko.intersectSphere(Nf,$x)===null||ko.origin.distanceToSquared($x)>(e.far-e.near)**2))&&(qx.copy(a).invert(),ko.copy(e.ray).applyMatrix4(qx),!(n.boundingBox!==null&&ko.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ko)))}_computeIntersections(e,t,n){let r;const a=this.geometry,l=this.material,c=a.index,f=a.attributes.position,h=a.attributes.uv,p=a.attributes.uv1,g=a.attributes.normal,_=a.groups,m=a.drawRange;if(c!==null)if(Array.isArray(l))for(let E=0,S=_.length;E<S;E++){const y=_[E],x=l[y.materialIndex],P=Math.max(y.start,m.start),R=Math.min(c.count,Math.min(y.start+y.count,m.start+m.count));for(let T=P,F=R;T<F;T+=3){const U=c.getX(T),N=c.getX(T+1),k=c.getX(T+2);r=Of(this,x,e,n,h,p,g,U,N,k),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{const E=Math.max(0,m.start),S=Math.min(c.count,m.start+m.count);for(let y=E,x=S;y<x;y+=3){const P=c.getX(y),R=c.getX(y+1),T=c.getX(y+2);r=Of(this,l,e,n,h,p,g,P,R,T),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(l))for(let E=0,S=_.length;E<S;E++){const y=_[E],x=l[y.materialIndex],P=Math.max(y.start,m.start),R=Math.min(f.count,Math.min(y.start+y.count,m.start+m.count));for(let T=P,F=R;T<F;T+=3){const U=T,N=T+1,k=T+2;r=Of(this,x,e,n,h,p,g,U,N,k),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{const E=Math.max(0,m.start),S=Math.min(f.count,m.start+m.count);for(let y=E,x=S;y<x;y+=3){const P=y,R=y+1,T=y+2;r=Of(this,l,e,n,h,p,g,P,R,T),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}}function CA(o,e,t,n,r,a,l,c){let f;if(e.side===ki?f=n.intersectTriangle(l,a,r,!0,c):f=n.intersectTriangle(r,a,l,e.side===xo,c),f===null)return null;Ff.copy(c),Ff.applyMatrix4(o.matrixWorld);const h=t.ray.origin.distanceTo(Ff);return h<t.near||h>t.far?null:{distance:h,point:Ff.clone(),object:o}}function Of(o,e,t,n,r,a,l,c,f,h){o.getVertexPosition(c,Lf),o.getVertexPosition(f,Df),o.getVertexPosition(h,If);const p=CA(o,e,t,n,Lf,Df,If,Kx);if(p){const g=new ue;kr.getBarycoord(Kx,Lf,Df,If,g),r&&(p.uv=kr.getInterpolatedAttribute(r,c,f,h,g,new Wt)),a&&(p.uv1=kr.getInterpolatedAttribute(a,c,f,h,g,new Wt)),l&&(p.normal=kr.getInterpolatedAttribute(l,c,f,h,g,new ue),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const _={a:c,b:f,c:h,normal:new ue,materialIndex:0};kr.getNormal(Lf,Df,If,_.normal),p.face=_,p.barycoord=g}return p}class nc extends Er{constructor(e=1,t=1,n=1,r=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:l};const c=this;r=Math.floor(r),a=Math.floor(a),l=Math.floor(l);const f=[],h=[],p=[],g=[];let _=0,m=0;E("z","y","x",-1,-1,n,t,e,l,a,0),E("z","y","x",1,-1,n,t,-e,l,a,1),E("x","z","y",1,1,e,n,t,r,l,2),E("x","z","y",1,-1,e,n,-t,r,l,3),E("x","y","z",1,-1,e,t,n,r,a,4),E("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(f),this.setAttribute("position",new sa(h,3)),this.setAttribute("normal",new sa(p,3)),this.setAttribute("uv",new sa(g,2));function E(S,y,x,P,R,T,F,U,N,k,b){const A=T/N,H=F/k,X=T/2,K=F/2,se=U/2,ce=N+1,ee=k+1;let J=0,V=0;const le=new ue;for(let I=0;I<ee;I++){const z=I*H-K;for(let oe=0;oe<ce;oe++){const Ue=oe*A-X;le[S]=Ue*P,le[y]=z*R,le[x]=se,h.push(le.x,le.y,le.z),le[S]=0,le[y]=0,le[x]=U>0?1:-1,p.push(le.x,le.y,le.z),g.push(oe/N),g.push(1-I/k),J+=1}}for(let I=0;I<k;I++)for(let z=0;z<N;z++){const oe=_+z+ce*I,Ue=_+z+ce*(I+1),Q=_+(z+1)+ce*(I+1),me=_+(z+1)+ce*I;f.push(oe,Ue,me),f.push(Ue,Q,me),V+=6}c.addGroup(m,V,b),m+=V,_+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nc(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Tl(o){const e={};for(const t in o){e[t]={};for(const n in o[t]){const r=o[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function gi(o){const e={};for(let t=0;t<o.length;t++){const n=Tl(o[t]);for(const r in n)e[r]=n[r]}return e}function RA(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function AM(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ht.workingColorSpace}const bA={clone:Tl,merge:gi};var PA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,NA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class es extends tc{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=PA,this.fragmentShader=NA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tl(e.uniforms),this.uniformsGroups=RA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const l=this.uniforms[r].value;l&&l.isTexture?t.uniforms[r]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[r]={type:"m4",value:l.toArray()}:t.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class CM extends zi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xn,this.projectionMatrix=new xn,this.projectionMatrixInverse=new xn,this.coordinateSystem=Ms}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Js=new ue,Zx=new Wt,Qx=new Wt;class Fr extends CM{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=wg*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Np*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wg*2*Math.atan(Math.tan(Np*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Js.x,Js.y).multiplyScalar(-e/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Js.x,Js.y).multiplyScalar(-e/Js.z)}getViewSize(e,t){return this.getViewBounds(e,Zx,Qx),t.subVectors(Qx,Zx)}setViewOffset(e,t,n,r,a,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Np*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r;const l=this.view;if(this.view!==null&&this.view.enabled){const f=l.fullWidth,h=l.fullHeight;a+=l.offsetX*r/f,t-=l.offsetY*n/h,r*=l.width/f,n*=l.height/h}const c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const qa=-90,$a=1;class LA extends zi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Fr(qa,$a,e,t);r.layers=this.layers,this.add(r);const a=new Fr(qa,$a,e,t);a.layers=this.layers,this.add(a);const l=new Fr(qa,$a,e,t);l.layers=this.layers,this.add(l);const c=new Fr(qa,$a,e,t);c.layers=this.layers,this.add(c);const f=new Fr(qa,$a,e,t);f.layers=this.layers,this.add(f);const h=new Fr(qa,$a,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,a,l,c,f]=t;for(const h of t)this.remove(h);if(e===Ms)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Sd)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,l,c,f,h,p]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,a),e.setRenderTarget(n,1,r),e.render(t,l),e.setRenderTarget(n,2,r),e.render(t,c),e.setRenderTarget(n,3,r),e.render(t,f),e.setRenderTarget(n,4,r),e.render(t,h),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,r),e.render(t,p),e.setRenderTarget(g,_,m),e.xr.enabled=E,n.texture.needsPMREMUpdate=!0}}class RM extends Mi{constructor(e,t,n,r,a,l,c,f,h,p){e=e!==void 0?e:[],t=t!==void 0?t:Sl,super(e,t,n,r,a,l,c,f,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class DA extends yo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new RM(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xr}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nc(5,5,5),a=new es({name:"CubemapFromEquirect",uniforms:Tl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ki,blending:fo});a.uniforms.tEquirect.value=t;const l=new Sr(r,a),c=t.minFilter;return t.minFilter===Zo&&(t.minFilter=xr),new LA(1,10,this).update(e,l),t.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(e,t,n,r){const a=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,r);e.setRenderTarget(a)}}const Qp=new ue,IA=new ue,UA=new Rt;class jo{constructor(e=new ue(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Qp.subVectors(n,t).cross(IA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Qp),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||UA.getNormalMatrix(e),r=this.coplanarPoint(Qp).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zo=new bl,kf=new ue;class bM{constructor(e=new jo,t=new jo,n=new jo,r=new jo,a=new jo,l=new jo){this.planes=[e,t,n,r,a,l]}set(e,t,n,r,a,l){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(a),c[5].copy(l),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ms){const n=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],f=r[3],h=r[4],p=r[5],g=r[6],_=r[7],m=r[8],E=r[9],S=r[10],y=r[11],x=r[12],P=r[13],R=r[14],T=r[15];if(n[0].setComponents(f-a,_-h,y-m,T-x).normalize(),n[1].setComponents(f+a,_+h,y+m,T+x).normalize(),n[2].setComponents(f+l,_+p,y+E,T+P).normalize(),n[3].setComponents(f-l,_-p,y-E,T-P).normalize(),n[4].setComponents(f-c,_-g,y-S,T-R).normalize(),t===Ms)n[5].setComponents(f+c,_+g,y+S,T+R).normalize();else if(t===Sd)n[5].setComponents(c,g,S,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zo)}intersectsSprite(e){return zo.center.set(0,0,0),zo.radius=.7071067811865476,zo.applyMatrix4(e.matrixWorld),this.intersectsSphere(zo)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(kf.x=r.normal.x>0?e.max.x:e.min.x,kf.y=r.normal.y>0?e.max.y:e.min.y,kf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(kf)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function PM(){let o=null,e=!1,t=null,n=null;function r(a,l){t(a,l),n=o.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=o.requestAnimationFrame(r),e=!0)},stop:function(){o.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){o=a}}}function FA(o){const e=new WeakMap;function t(c,f){const h=c.array,p=c.usage,g=h.byteLength,_=o.createBuffer();o.bindBuffer(f,_),o.bufferData(f,h,p),c.onUploadCallback();let m;if(h instanceof Float32Array)m=o.FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?m=o.HALF_FLOAT:m=o.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=o.SHORT;else if(h instanceof Uint32Array)m=o.UNSIGNED_INT;else if(h instanceof Int32Array)m=o.INT;else if(h instanceof Int8Array)m=o.BYTE;else if(h instanceof Uint8Array)m=o.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:g}}function n(c,f,h){const p=f.array,g=f.updateRanges;if(o.bindBuffer(h,c),g.length===0)o.bufferSubData(h,0,p);else{g.sort((m,E)=>m.start-E.start);let _=0;for(let m=1;m<g.length;m++){const E=g[_],S=g[m];S.start<=E.start+E.count+1?E.count=Math.max(E.count,S.start+S.count-E.start):(++_,g[_]=S)}g.length=_+1;for(let m=0,E=g.length;m<E;m++){const S=g[m];o.bufferSubData(h,S.start*p.BYTES_PER_ELEMENT,p,S.start,S.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const f=e.get(c);f&&(o.deleteBuffer(f.buffer),e.delete(c))}function l(c,f){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=e.get(c);if(h===void 0)e.set(c,t(c,f));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,f),h.version=c.version}}return{get:r,remove:a,update:l}}class Nd extends Er{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const a=e/2,l=t/2,c=Math.floor(n),f=Math.floor(r),h=c+1,p=f+1,g=e/c,_=t/f,m=[],E=[],S=[],y=[];for(let x=0;x<p;x++){const P=x*_-l;for(let R=0;R<h;R++){const T=R*g-a;E.push(T,-P,0),S.push(0,0,1),y.push(R/c),y.push(1-x/f)}}for(let x=0;x<f;x++)for(let P=0;P<c;P++){const R=P+h*x,T=P+h*(x+1),F=P+1+h*(x+1),U=P+1+h*x;m.push(R,T,U),m.push(T,F,U)}this.setIndex(m),this.setAttribute("position",new sa(E,3)),this.setAttribute("normal",new sa(S,3)),this.setAttribute("uv",new sa(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nd(e.width,e.height,e.widthSegments,e.heightSegments)}}var OA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kA=`#ifdef USE_ALPHAHASH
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
#endif`,zA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,VA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,GA=`#ifdef USE_AOMAP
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
#endif`,WA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jA=`#ifdef USE_BATCHING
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
#endif`,XA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,YA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$A=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,KA=`#ifdef USE_IRIDESCENCE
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
#endif`,ZA=`#ifdef USE_BUMPMAP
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
#endif`,QA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,JA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nC=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,iC=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rC=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sC=`#if defined( USE_COLOR_ALPHA )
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
#endif`,oC=`#define PI 3.141592653589793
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
} // validated`,aC=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lC=`vec3 transformedNormal = objectNormal;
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
#endif`,uC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hC="gl_FragColor = linearToOutputTexel( gl_FragColor );",pC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mC=`#ifdef USE_ENVMAP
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
#endif`,gC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_C=`#ifdef USE_ENVMAP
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
#endif`,vC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xC=`#ifdef USE_ENVMAP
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
#endif`,yC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,MC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,EC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wC=`#ifdef USE_GRADIENTMAP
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
}`,TC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,AC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,CC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,RC=`uniform bool receiveShadow;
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
#endif`,bC=`#ifdef USE_ENVMAP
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
#endif`,PC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,NC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,LC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,DC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,IC=`PhysicalMaterial material;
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
#endif`,UC=`struct PhysicalMaterial {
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
}`,FC=`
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
#endif`,OC=`#if defined( RE_IndirectDiffuse )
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
#endif`,kC=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zC=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,BC=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HC=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VC=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,GC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,WC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,XC=`#if defined( USE_POINTS_UV )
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
#endif`,YC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$C=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KC=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ZC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QC=`#ifdef USE_MORPHTARGETS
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
#endif`,JC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tR=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sR=`#ifdef USE_NORMALMAP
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
#endif`,oR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_R=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,SR=`float getShadowMask() {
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
}`,MR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ER=`#ifdef USE_SKINNING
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
#endif`,wR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TR=`#ifdef USE_SKINNING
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
#endif`,AR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,CR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,RR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,PR=`#ifdef USE_TRANSMISSION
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
#endif`,NR=`#ifdef USE_TRANSMISSION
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
#endif`,LR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const FR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,OR=`uniform sampler2D t2D;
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
}`,kR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zR=`#ifdef ENVMAP_TYPE_CUBE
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
}`,BR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VR=`#include <common>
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
}`,GR=`#if DEPTH_PACKING == 3200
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
}`,WR=`#define DISTANCE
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
}`,jR=`#define DISTANCE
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
}`,XR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,YR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qR=`uniform float scale;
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
}`,$R=`uniform vec3 diffuse;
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
}`,KR=`#include <common>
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
}`,ZR=`uniform vec3 diffuse;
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
}`,QR=`#define LAMBERT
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
}`,JR=`#define LAMBERT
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
}`,e2=`#define MATCAP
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
}`,t2=`#define MATCAP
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
}`,n2=`#define NORMAL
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
}`,i2=`#define NORMAL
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
}`,r2=`#define PHONG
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
}`,s2=`#define PHONG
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
}`,o2=`#define STANDARD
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
}`,a2=`#define STANDARD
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
}`,l2=`#define TOON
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
}`,u2=`#define TOON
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
}`,c2=`uniform float size;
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
}`,f2=`uniform vec3 diffuse;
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
}`,d2=`#include <common>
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
}`,h2=`uniform vec3 color;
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
}`,p2=`uniform float rotation;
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
}`,m2=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:OA,alphahash_pars_fragment:kA,alphamap_fragment:zA,alphamap_pars_fragment:BA,alphatest_fragment:HA,alphatest_pars_fragment:VA,aomap_fragment:GA,aomap_pars_fragment:WA,batching_pars_vertex:jA,batching_vertex:XA,begin_vertex:YA,beginnormal_vertex:qA,bsdfs:$A,iridescence_fragment:KA,bumpmap_pars_fragment:ZA,clipping_planes_fragment:QA,clipping_planes_pars_fragment:JA,clipping_planes_pars_vertex:eC,clipping_planes_vertex:tC,color_fragment:nC,color_pars_fragment:iC,color_pars_vertex:rC,color_vertex:sC,common:oC,cube_uv_reflection_fragment:aC,defaultnormal_vertex:lC,displacementmap_pars_vertex:uC,displacementmap_vertex:cC,emissivemap_fragment:fC,emissivemap_pars_fragment:dC,colorspace_fragment:hC,colorspace_pars_fragment:pC,envmap_fragment:mC,envmap_common_pars_fragment:gC,envmap_pars_fragment:_C,envmap_pars_vertex:vC,envmap_physical_pars_fragment:bC,envmap_vertex:xC,fog_vertex:yC,fog_pars_vertex:SC,fog_fragment:MC,fog_pars_fragment:EC,gradientmap_pars_fragment:wC,lightmap_pars_fragment:TC,lights_lambert_fragment:AC,lights_lambert_pars_fragment:CC,lights_pars_begin:RC,lights_toon_fragment:PC,lights_toon_pars_fragment:NC,lights_phong_fragment:LC,lights_phong_pars_fragment:DC,lights_physical_fragment:IC,lights_physical_pars_fragment:UC,lights_fragment_begin:FC,lights_fragment_maps:OC,lights_fragment_end:kC,logdepthbuf_fragment:zC,logdepthbuf_pars_fragment:BC,logdepthbuf_pars_vertex:HC,logdepthbuf_vertex:VC,map_fragment:GC,map_pars_fragment:WC,map_particle_fragment:jC,map_particle_pars_fragment:XC,metalnessmap_fragment:YC,metalnessmap_pars_fragment:qC,morphinstance_vertex:$C,morphcolor_vertex:KC,morphnormal_vertex:ZC,morphtarget_pars_vertex:QC,morphtarget_vertex:JC,normal_fragment_begin:eR,normal_fragment_maps:tR,normal_pars_fragment:nR,normal_pars_vertex:iR,normal_vertex:rR,normalmap_pars_fragment:sR,clearcoat_normal_fragment_begin:oR,clearcoat_normal_fragment_maps:aR,clearcoat_pars_fragment:lR,iridescence_pars_fragment:uR,opaque_fragment:cR,packing:fR,premultiplied_alpha_fragment:dR,project_vertex:hR,dithering_fragment:pR,dithering_pars_fragment:mR,roughnessmap_fragment:gR,roughnessmap_pars_fragment:_R,shadowmap_pars_fragment:vR,shadowmap_pars_vertex:xR,shadowmap_vertex:yR,shadowmask_pars_fragment:SR,skinbase_vertex:MR,skinning_pars_vertex:ER,skinning_vertex:wR,skinnormal_vertex:TR,specularmap_fragment:AR,specularmap_pars_fragment:CR,tonemapping_fragment:RR,tonemapping_pars_fragment:bR,transmission_fragment:PR,transmission_pars_fragment:NR,uv_pars_fragment:LR,uv_pars_vertex:DR,uv_vertex:IR,worldpos_vertex:UR,background_vert:FR,background_frag:OR,backgroundCube_vert:kR,backgroundCube_frag:zR,cube_vert:BR,cube_frag:HR,depth_vert:VR,depth_frag:GR,distanceRGBA_vert:WR,distanceRGBA_frag:jR,equirect_vert:XR,equirect_frag:YR,linedashed_vert:qR,linedashed_frag:$R,meshbasic_vert:KR,meshbasic_frag:ZR,meshlambert_vert:QR,meshlambert_frag:JR,meshmatcap_vert:e2,meshmatcap_frag:t2,meshnormal_vert:n2,meshnormal_frag:i2,meshphong_vert:r2,meshphong_frag:s2,meshphysical_vert:o2,meshphysical_frag:a2,meshtoon_vert:l2,meshtoon_frag:u2,points_vert:c2,points_frag:f2,shadow_vert:d2,shadow_frag:h2,sprite_vert:p2,sprite_frag:m2},Ve={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},Xr={basic:{uniforms:gi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:gi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Zt(0)}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:gi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:gi([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:gi([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Zt(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:gi([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:gi([Ve.points,Ve.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:gi([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:gi([Ve.common,Ve.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:gi([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:gi([Ve.sprite,Ve.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distanceRGBA:{uniforms:gi([Ve.common,Ve.displacementmap,{referencePosition:{value:new ue},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distanceRGBA_vert,fragmentShader:bt.distanceRGBA_frag},shadow:{uniforms:gi([Ve.lights,Ve.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Xr.physical={uniforms:gi([Xr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};const zf={r:0,b:0,g:0},Bo=new Cs,g2=new xn;function _2(o,e,t,n,r,a,l){const c=new Zt(0);let f=a===!0?0:1,h,p,g=null,_=0,m=null;function E(P){let R=P.isScene===!0?P.background:null;return R&&R.isTexture&&(R=(P.backgroundBlurriness>0?t:e).get(R)),R}function S(P){let R=!1;const T=E(P);T===null?x(c,f):T&&T.isColor&&(x(T,1),R=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,l):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,l),(o.autoClear||R)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(P,R){const T=E(R);T&&(T.isCubeTexture||T.mapping===bd)?(p===void 0&&(p=new Sr(new nc(1,1,1),new es({name:"BackgroundCubeMaterial",uniforms:Tl(Xr.backgroundCube.uniforms),vertexShader:Xr.backgroundCube.vertexShader,fragmentShader:Xr.backgroundCube.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(F,U,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),Bo.copy(R.backgroundRotation),Bo.x*=-1,Bo.y*=-1,Bo.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Bo.y*=-1,Bo.z*=-1),p.material.uniforms.envMap.value=T,p.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(g2.makeRotationFromEuler(Bo)),p.material.toneMapped=Ht.getTransfer(T.colorSpace)!==Jt,(g!==T||_!==T.version||m!==o.toneMapping)&&(p.material.needsUpdate=!0,g=T,_=T.version,m=o.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)):T&&T.isTexture&&(h===void 0&&(h=new Sr(new Nd(2,2),new es({name:"BackgroundMaterial",uniforms:Tl(Xr.background.uniforms),vertexShader:Xr.background.vertexShader,fragmentShader:Xr.background.fragmentShader,side:xo,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=T,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.toneMapped=Ht.getTransfer(T.colorSpace)!==Jt,T.matrixAutoUpdate===!0&&T.updateMatrix(),h.material.uniforms.uvTransform.value.copy(T.matrix),(g!==T||_!==T.version||m!==o.toneMapping)&&(h.material.needsUpdate=!0,g=T,_=T.version,m=o.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null))}function x(P,R){P.getRGB(zf,AM(o)),n.buffers.color.setClear(zf.r,zf.g,zf.b,R,l)}return{getClearColor:function(){return c},setClearColor:function(P,R=1){c.set(P),f=R,x(c,f)},getClearAlpha:function(){return f},setClearAlpha:function(P){f=P,x(c,f)},render:S,addToRenderList:y}}function v2(o,e){const t=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},r=_(null);let a=r,l=!1;function c(A,H,X,K,se){let ce=!1;const ee=g(K,X,H);a!==ee&&(a=ee,h(a.object)),ce=m(A,K,X,se),ce&&E(A,K,X,se),se!==null&&e.update(se,o.ELEMENT_ARRAY_BUFFER),(ce||l)&&(l=!1,T(A,H,X,K),se!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function f(){return o.createVertexArray()}function h(A){return o.bindVertexArray(A)}function p(A){return o.deleteVertexArray(A)}function g(A,H,X){const K=X.wireframe===!0;let se=n[A.id];se===void 0&&(se={},n[A.id]=se);let ce=se[H.id];ce===void 0&&(ce={},se[H.id]=ce);let ee=ce[K];return ee===void 0&&(ee=_(f()),ce[K]=ee),ee}function _(A){const H=[],X=[],K=[];for(let se=0;se<t;se++)H[se]=0,X[se]=0,K[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:X,attributeDivisors:K,object:A,attributes:{},index:null}}function m(A,H,X,K){const se=a.attributes,ce=H.attributes;let ee=0;const J=X.getAttributes();for(const V in J)if(J[V].location>=0){const I=se[V];let z=ce[V];if(z===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(z=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(z=A.instanceColor)),I===void 0||I.attribute!==z||z&&I.data!==z.data)return!0;ee++}return a.attributesNum!==ee||a.index!==K}function E(A,H,X,K){const se={},ce=H.attributes;let ee=0;const J=X.getAttributes();for(const V in J)if(J[V].location>=0){let I=ce[V];I===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(I=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(I=A.instanceColor));const z={};z.attribute=I,I&&I.data&&(z.data=I.data),se[V]=z,ee++}a.attributes=se,a.attributesNum=ee,a.index=K}function S(){const A=a.newAttributes;for(let H=0,X=A.length;H<X;H++)A[H]=0}function y(A){x(A,0)}function x(A,H){const X=a.newAttributes,K=a.enabledAttributes,se=a.attributeDivisors;X[A]=1,K[A]===0&&(o.enableVertexAttribArray(A),K[A]=1),se[A]!==H&&(o.vertexAttribDivisor(A,H),se[A]=H)}function P(){const A=a.newAttributes,H=a.enabledAttributes;for(let X=0,K=H.length;X<K;X++)H[X]!==A[X]&&(o.disableVertexAttribArray(X),H[X]=0)}function R(A,H,X,K,se,ce,ee){ee===!0?o.vertexAttribIPointer(A,H,X,se,ce):o.vertexAttribPointer(A,H,X,K,se,ce)}function T(A,H,X,K){S();const se=K.attributes,ce=X.getAttributes(),ee=H.defaultAttributeValues;for(const J in ce){const V=ce[J];if(V.location>=0){let le=se[J];if(le===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(le=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(le=A.instanceColor)),le!==void 0){const I=le.normalized,z=le.itemSize,oe=e.get(le);if(oe===void 0)continue;const Ue=oe.buffer,Q=oe.type,me=oe.bytesPerElement,he=Q===o.INT||Q===o.UNSIGNED_INT||le.gpuType===n_;if(le.isInterleavedBufferAttribute){const ge=le.data,Se=ge.stride,we=le.offset;if(ge.isInstancedInterleavedBuffer){for(let Ye=0;Ye<V.locationSize;Ye++)x(V.location+Ye,ge.meshPerAttribute);A.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ye=0;Ye<V.locationSize;Ye++)y(V.location+Ye);o.bindBuffer(o.ARRAY_BUFFER,Ue);for(let Ye=0;Ye<V.locationSize;Ye++)R(V.location+Ye,z/V.locationSize,Q,I,Se*me,(we+z/V.locationSize*Ye)*me,he)}else{if(le.isInstancedBufferAttribute){for(let ge=0;ge<V.locationSize;ge++)x(V.location+ge,le.meshPerAttribute);A.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ge=0;ge<V.locationSize;ge++)y(V.location+ge);o.bindBuffer(o.ARRAY_BUFFER,Ue);for(let ge=0;ge<V.locationSize;ge++)R(V.location+ge,z/V.locationSize,Q,I,z*me,z/V.locationSize*ge*me,he)}}else if(ee!==void 0){const I=ee[J];if(I!==void 0)switch(I.length){case 2:o.vertexAttrib2fv(V.location,I);break;case 3:o.vertexAttrib3fv(V.location,I);break;case 4:o.vertexAttrib4fv(V.location,I);break;default:o.vertexAttrib1fv(V.location,I)}}}}P()}function F(){k();for(const A in n){const H=n[A];for(const X in H){const K=H[X];for(const se in K)p(K[se].object),delete K[se];delete H[X]}delete n[A]}}function U(A){if(n[A.id]===void 0)return;const H=n[A.id];for(const X in H){const K=H[X];for(const se in K)p(K[se].object),delete K[se];delete H[X]}delete n[A.id]}function N(A){for(const H in n){const X=n[H];if(X[A.id]===void 0)continue;const K=X[A.id];for(const se in K)p(K[se].object),delete K[se];delete X[A.id]}}function k(){b(),l=!0,a!==r&&(a=r,h(a.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:k,resetDefaultState:b,dispose:F,releaseStatesOfGeometry:U,releaseStatesOfProgram:N,initAttributes:S,enableAttribute:y,disableUnusedAttributes:P}}function x2(o,e,t){let n;function r(h){n=h}function a(h,p){o.drawArrays(n,h,p),t.update(p,n,1)}function l(h,p,g){g!==0&&(o.drawArraysInstanced(n,h,p,g),t.update(p,n,g))}function c(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,p,0,g);let m=0;for(let E=0;E<g;E++)m+=p[E];t.update(m,n,1)}function f(h,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let E=0;E<h.length;E++)l(h[E],p[E],_[E]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,p,0,_,0,g);let E=0;for(let S=0;S<g;S++)E+=p[S]*_[S];t.update(E,n,1)}}this.setMode=r,this.render=a,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function y2(o,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");r=o.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(N){return!(N!==yr&&n.convert(N)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(N){const k=N===Al&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==Jr&&n.convert(N)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Kr&&!k)}function f(N){if(N==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const p=f(h);p!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const g=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),R=o.getParameter(o.MAX_VARYING_VECTORS),T=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=E>0,U=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:f,textureFormatReadable:l,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:g,reverseDepthBuffer:_,maxTextures:m,maxVertexTextures:E,maxTextureSize:S,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:P,maxVaryings:R,maxFragmentUniforms:T,vertexTextures:F,maxSamples:U}}function S2(o){const e=this;let t=null,n=0,r=!1,a=!1;const l=new jo,c=new Rt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const m=g.length!==0||_||n!==0||r;return r=_,n=g.length,m},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,_){t=p(g,_,0)},this.setState=function(g,_,m){const E=g.clippingPlanes,S=g.clipIntersection,y=g.clipShadows,x=o.get(g);if(!r||E===null||E.length===0||a&&!y)a?p(null):h();else{const P=a?0:n,R=P*4;let T=x.clippingState||null;f.value=T,T=p(E,_,R,m);for(let F=0;F!==R;++F)T[F]=t[F];x.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=P}};function h(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(g,_,m,E){const S=g!==null?g.length:0;let y=null;if(S!==0){if(y=f.value,E!==!0||y===null){const x=m+S*4,P=_.matrixWorldInverse;c.getNormalMatrix(P),(y===null||y.length<x)&&(y=new Float32Array(x));for(let R=0,T=m;R!==S;++R,T+=4)l.copy(g[R]).applyMatrix4(P,c),l.normal.toArray(y,T),y[T+3]=l.constant}f.value=y,f.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,y}}function M2(o){let e=new WeakMap;function t(l,c){return c===qm?l.mapping=Sl:c===$m&&(l.mapping=Ml),l}function n(l){if(l&&l.isTexture){const c=l.mapping;if(c===qm||c===$m)if(e.has(l)){const f=e.get(l).texture;return t(f,l.mapping)}else{const f=l.image;if(f&&f.height>0){const h=new DA(f.height);return h.fromEquirectangularTexture(o,l),e.set(l,h),l.addEventListener("dispose",r),t(h.texture,l.mapping)}else return null}}return l}function r(l){const c=l.target;c.removeEventListener("dispose",r);const f=e.get(c);f!==void 0&&(e.delete(c),f.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class NM extends CM{constructor(e=-1,t=1,n=1,r=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=n-e,l=n+e,c=r+t,f=r-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,l=a+h*this.view.width,c-=p*this.view.offsetY,f=c-p*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const nl=4,Jx=[.125,.215,.35,.446,.526,.582],Yo=20,Jp=new NM,ey=new Zt;let em=null,tm=0,nm=0,im=!1;const Xo=(1+Math.sqrt(5))/2,Ka=1/Xo,ty=[new ue(-Xo,Ka,0),new ue(Xo,Ka,0),new ue(-Ka,0,Xo),new ue(Ka,0,Xo),new ue(0,Xo,-Ka),new ue(0,Xo,Ka),new ue(-1,1,-1),new ue(1,1,-1),new ue(-1,1,1),new ue(1,1,1)];class ny{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){em=this._renderer.getRenderTarget(),tm=this._renderer.getActiveCubeFace(),nm=this._renderer.getActiveMipmapLevel(),im=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ry(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(em,tm,nm),this._renderer.xr.enabled=im,e.scissorTest=!1,Bf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Sl||e.mapping===Ml?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),em=this._renderer.getRenderTarget(),tm=this._renderer.getActiveCubeFace(),nm=this._renderer.getActiveMipmapLevel(),im=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xr,minFilter:xr,generateMipmaps:!1,type:Al,format:yr,colorSpace:Cl,depthBuffer:!1},r=iy(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iy(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E2(a)),this._blurMaterial=w2(a,e,t)}return r}_compileMaterial(e){const t=new Sr(this._lodPlanes[0],e);this._renderer.compile(t,Jp)}_sceneToCubeUV(e,t,n,r){const c=new Fr(90,1,t,n),f=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,g=p.autoClear,_=p.toneMapping;p.getClearColor(ey),p.toneMapping=ho,p.autoClear=!1;const m=new EM({name:"PMREM.Background",side:ki,depthWrite:!1,depthTest:!1}),E=new Sr(new nc,m);let S=!1;const y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,S=!0):(m.color.copy(ey),S=!0);for(let x=0;x<6;x++){const P=x%3;P===0?(c.up.set(0,f[x],0),c.lookAt(h[x],0,0)):P===1?(c.up.set(0,0,f[x]),c.lookAt(0,h[x],0)):(c.up.set(0,f[x],0),c.lookAt(0,0,h[x]));const R=this._cubeSize;Bf(r,P*R,x>2?R:0,R,R),p.setRenderTarget(r),S&&p.render(E,c),p.render(e,c)}E.geometry.dispose(),E.material.dispose(),p.toneMapping=_,p.autoClear=g,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Sl||e.mapping===Ml;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ry());const a=r?this._cubemapMaterial:this._equirectMaterial,l=new Sr(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=e;const f=this._cubeSize;Bf(t,0,0,3*f,2*f),n.setRenderTarget(t),n.render(l,Jp)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),c=ty[(r-a-1)%ty.length];this._blur(e,a-1,a,l,c)}t.autoClear=n}_blur(e,t,n,r,a){const l=this._pingPongRenderTarget;this._halfBlur(e,l,t,n,r,"latitudinal",a),this._halfBlur(l,e,n,n,r,"longitudinal",a)}_halfBlur(e,t,n,r,a,l,c){const f=this._renderer,h=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,g=new Sr(this._lodPlanes[r],h),_=h.uniforms,m=this._sizeLods[n]-1,E=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*Yo-1),S=a/E,y=isFinite(a)?1+Math.floor(p*S):Yo;y>Yo&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Yo}`);const x=[];let P=0;for(let N=0;N<Yo;++N){const k=N/S,b=Math.exp(-k*k/2);x.push(b),N===0?P+=b:N<y&&(P+=2*b)}for(let N=0;N<x.length;N++)x[N]=x[N]/P;_.envMap.value=e.texture,_.samples.value=y,_.weights.value=x,_.latitudinal.value=l==="latitudinal",c&&(_.poleAxis.value=c);const{_lodMax:R}=this;_.dTheta.value=E,_.mipInt.value=R-n;const T=this._sizeLods[r],F=3*T*(r>R-nl?r-R+nl:0),U=4*(this._cubeSize-T);Bf(t,F,U,3*T,2*T),f.setRenderTarget(t),f.render(g,Jp)}}function E2(o){const e=[],t=[],n=[];let r=o;const a=o-nl+1+Jx.length;for(let l=0;l<a;l++){const c=Math.pow(2,r);t.push(c);let f=1/c;l>o-nl?f=Jx[l-o+nl-1]:l===0&&(f=0),n.push(f);const h=1/(c-2),p=-h,g=1+h,_=[p,p,g,p,g,g,p,p,g,g,p,g],m=6,E=6,S=3,y=2,x=1,P=new Float32Array(S*E*m),R=new Float32Array(y*E*m),T=new Float32Array(x*E*m);for(let U=0;U<m;U++){const N=U%3*2/3-1,k=U>2?0:-1,b=[N,k,0,N+2/3,k,0,N+2/3,k+1,0,N,k,0,N+2/3,k+1,0,N,k+1,0];P.set(b,S*E*U),R.set(_,y*E*U);const A=[U,U,U,U,U,U];T.set(A,x*E*U)}const F=new Er;F.setAttribute("position",new En(P,S)),F.setAttribute("uv",new En(R,y)),F.setAttribute("faceIndex",new En(T,x)),e.push(F),r>nl&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function iy(o,e,t){const n=new yo(o,e,t);return n.texture.mapping=bd,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bf(o,e,t,n,r){o.viewport.set(e,t,n,r),o.scissor.set(e,t,n,r)}function w2(o,e,t){const n=new Float32Array(Yo),r=new ue(0,1,0);return new es({name:"SphericalGaussianBlur",defines:{n:Yo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:l_(),fragmentShader:`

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
		`,blending:fo,depthTest:!1,depthWrite:!1})}function ry(){return new es({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:l_(),fragmentShader:`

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
		`,blending:fo,depthTest:!1,depthWrite:!1})}function sy(){return new es({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:l_(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fo,depthTest:!1,depthWrite:!1})}function l_(){return`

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
	`}function T2(o){let e=new WeakMap,t=null;function n(c){if(c&&c.isTexture){const f=c.mapping,h=f===qm||f===$m,p=f===Sl||f===Ml;if(h||p){let g=e.get(c);const _=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==_)return t===null&&(t=new ny(o)),g=h?t.fromEquirectangular(c,g):t.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),g.texture;if(g!==void 0)return g.texture;{const m=c.image;return h&&m&&m.height>0||p&&m&&r(m)?(t===null&&(t=new ny(o)),g=h?t.fromEquirectangular(c):t.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),c.addEventListener("dispose",a),g.texture):null}}}return c}function r(c){let f=0;const h=6;for(let p=0;p<h;p++)c[p]!==void 0&&f++;return f===h}function a(c){const f=c.target;f.removeEventListener("dispose",a);const h=e.get(f);h!==void 0&&(e.delete(f),h.dispose())}function l(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:l}}function A2(o){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=o.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Au("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function C2(o,e,t,n){const r={},a=new WeakMap;function l(g){const _=g.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);for(const E in _.morphAttributes){const S=_.morphAttributes[E];for(let y=0,x=S.length;y<x;y++)e.remove(S[y])}_.removeEventListener("dispose",l),delete r[_.id];const m=a.get(_);m&&(e.remove(m),a.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(g,_){return r[_.id]===!0||(_.addEventListener("dispose",l),r[_.id]=!0,t.memory.geometries++),_}function f(g){const _=g.attributes;for(const E in _)e.update(_[E],o.ARRAY_BUFFER);const m=g.morphAttributes;for(const E in m){const S=m[E];for(let y=0,x=S.length;y<x;y++)e.update(S[y],o.ARRAY_BUFFER)}}function h(g){const _=[],m=g.index,E=g.attributes.position;let S=0;if(m!==null){const P=m.array;S=m.version;for(let R=0,T=P.length;R<T;R+=3){const F=P[R+0],U=P[R+1],N=P[R+2];_.push(F,U,U,N,N,F)}}else if(E!==void 0){const P=E.array;S=E.version;for(let R=0,T=P.length/3-1;R<T;R+=3){const F=R+0,U=R+1,N=R+2;_.push(F,U,U,N,N,F)}}else return;const y=new(_M(_)?TM:wM)(_,1);y.version=S;const x=a.get(g);x&&e.remove(x),a.set(g,y)}function p(g){const _=a.get(g);if(_){const m=g.index;m!==null&&_.version<m.version&&h(g)}else h(g);return a.get(g)}return{get:c,update:f,getWireframeAttribute:p}}function R2(o,e,t){let n;function r(_){n=_}let a,l;function c(_){a=_.type,l=_.bytesPerElement}function f(_,m){o.drawElements(n,m,a,_*l),t.update(m,n,1)}function h(_,m,E){E!==0&&(o.drawElementsInstanced(n,m,a,_*l,E),t.update(m,n,E))}function p(_,m,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,a,_,0,E);let y=0;for(let x=0;x<E;x++)y+=m[x];t.update(y,n,1)}function g(_,m,E,S){if(E===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let x=0;x<_.length;x++)h(_[x]/l,m[x],S[x]);else{y.multiDrawElementsInstancedWEBGL(n,m,0,a,_,0,S,0,E);let x=0;for(let P=0;P<E;P++)x+=m[P]*S[P];t.update(x,n,1)}}this.setMode=r,this.setIndex=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=p,this.renderMultiDrawInstances=g}function b2(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,l,c){switch(t.calls++,l){case o.TRIANGLES:t.triangles+=c*(a/3);break;case o.LINES:t.lines+=c*(a/2);break;case o.LINE_STRIP:t.lines+=c*(a-1);break;case o.LINE_LOOP:t.lines+=c*a;break;case o.POINTS:t.points+=c*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function P2(o,e,t){const n=new WeakMap,r=new wn;function a(l,c,f){const h=l.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=p!==void 0?p.length:0;let _=n.get(c);if(_===void 0||_.count!==g){let A=function(){k.dispose(),n.delete(c),c.removeEventListener("dispose",A)};var m=A;_!==void 0&&_.texture.dispose();const E=c.morphAttributes.position!==void 0,S=c.morphAttributes.normal!==void 0,y=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],P=c.morphAttributes.normal||[],R=c.morphAttributes.color||[];let T=0;E===!0&&(T=1),S===!0&&(T=2),y===!0&&(T=3);let F=c.attributes.position.count*T,U=1;F>e.maxTextureSize&&(U=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const N=new Float32Array(F*U*4*g),k=new xM(N,F,U,g);k.type=Kr,k.needsUpdate=!0;const b=T*4;for(let H=0;H<g;H++){const X=x[H],K=P[H],se=R[H],ce=F*U*4*H;for(let ee=0;ee<X.count;ee++){const J=ee*b;E===!0&&(r.fromBufferAttribute(X,ee),N[ce+J+0]=r.x,N[ce+J+1]=r.y,N[ce+J+2]=r.z,N[ce+J+3]=0),S===!0&&(r.fromBufferAttribute(K,ee),N[ce+J+4]=r.x,N[ce+J+5]=r.y,N[ce+J+6]=r.z,N[ce+J+7]=0),y===!0&&(r.fromBufferAttribute(se,ee),N[ce+J+8]=r.x,N[ce+J+9]=r.y,N[ce+J+10]=r.z,N[ce+J+11]=se.itemSize===4?r.w:1)}}_={count:g,texture:k,size:new Wt(F,U)},n.set(c,_),c.addEventListener("dispose",A)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)f.getUniforms().setValue(o,"morphTexture",l.morphTexture,t);else{let E=0;for(let y=0;y<h.length;y++)E+=h[y];const S=c.morphTargetsRelative?1:1-E;f.getUniforms().setValue(o,"morphTargetBaseInfluence",S),f.getUniforms().setValue(o,"morphTargetInfluences",h)}f.getUniforms().setValue(o,"morphTargetsTexture",_.texture,t),f.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:a}}function N2(o,e,t,n){let r=new WeakMap;function a(f){const h=n.render.frame,p=f.geometry,g=e.get(f,p);if(r.get(g)!==h&&(e.update(g),r.set(g,h)),f.isInstancedMesh&&(f.hasEventListener("dispose",c)===!1&&f.addEventListener("dispose",c),r.get(f)!==h&&(t.update(f.instanceMatrix,o.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,o.ARRAY_BUFFER),r.set(f,h))),f.isSkinnedMesh){const _=f.skeleton;r.get(_)!==h&&(_.update(),r.set(_,h))}return g}function l(){r=new WeakMap}function c(f){const h=f.target;h.removeEventListener("dispose",c),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}class LM extends Mi{constructor(e,t,n,r,a,l,c,f,h,p=fl){if(p!==fl&&p!==wl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&p===fl&&(n=ua),n===void 0&&p===wl&&(n=El),super(null,r,a,l,c,f,p,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=c!==void 0?c:Si,this.minFilter=f!==void 0?f:Si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const DM=new Mi,oy=new LM(1,1),IM=new xM,UM=new _A,FM=new RM,ay=[],ly=[],uy=new Float32Array(16),cy=new Float32Array(9),fy=new Float32Array(4);function Pl(o,e,t){const n=o[0];if(n<=0||n>0)return o;const r=e*t;let a=ay[r];if(a===void 0&&(a=new Float32Array(r),ay[r]=a),e!==0){n.toArray(a,0);for(let l=1,c=0;l!==e;++l)c+=t,o[l].toArray(a,c)}return a}function Fn(o,e){if(o.length!==e.length)return!1;for(let t=0,n=o.length;t<n;t++)if(o[t]!==e[t])return!1;return!0}function On(o,e){for(let t=0,n=e.length;t<n;t++)o[t]=e[t]}function Ld(o,e){let t=ly[e];t===void 0&&(t=new Int32Array(e),ly[e]=t);for(let n=0;n!==e;++n)t[n]=o.allocateTextureUnit();return t}function L2(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function D2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;o.uniform2fv(this.addr,e),On(t,e)}}function I2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fn(t,e))return;o.uniform3fv(this.addr,e),On(t,e)}}function U2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;o.uniform4fv(this.addr,e),On(t,e)}}function F2(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Fn(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,n))return;fy.set(n),o.uniformMatrix2fv(this.addr,!1,fy),On(t,n)}}function O2(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Fn(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,n))return;cy.set(n),o.uniformMatrix3fv(this.addr,!1,cy),On(t,n)}}function k2(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Fn(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,n))return;uy.set(n),o.uniformMatrix4fv(this.addr,!1,uy),On(t,n)}}function z2(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function B2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;o.uniform2iv(this.addr,e),On(t,e)}}function H2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;o.uniform3iv(this.addr,e),On(t,e)}}function V2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;o.uniform4iv(this.addr,e),On(t,e)}}function G2(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function W2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;o.uniform2uiv(this.addr,e),On(t,e)}}function j2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;o.uniform3uiv(this.addr,e),On(t,e)}}function X2(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;o.uniform4uiv(this.addr,e),On(t,e)}}function Y2(o,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(o.uniform1i(this.addr,r),n[0]=r);let a;this.type===o.SAMPLER_2D_SHADOW?(oy.compareFunction=gM,a=oy):a=DM,t.setTexture2D(e||a,r)}function q2(o,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(o.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||UM,r)}function $2(o,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(o.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||FM,r)}function K2(o,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(o.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||IM,r)}function Z2(o){switch(o){case 5126:return L2;case 35664:return D2;case 35665:return I2;case 35666:return U2;case 35674:return F2;case 35675:return O2;case 35676:return k2;case 5124:case 35670:return z2;case 35667:case 35671:return B2;case 35668:case 35672:return H2;case 35669:case 35673:return V2;case 5125:return G2;case 36294:return W2;case 36295:return j2;case 36296:return X2;case 35678:case 36198:case 36298:case 36306:case 35682:return Y2;case 35679:case 36299:case 36307:return q2;case 35680:case 36300:case 36308:case 36293:return $2;case 36289:case 36303:case 36311:case 36292:return K2}}function Q2(o,e){o.uniform1fv(this.addr,e)}function J2(o,e){const t=Pl(e,this.size,2);o.uniform2fv(this.addr,t)}function eb(o,e){const t=Pl(e,this.size,3);o.uniform3fv(this.addr,t)}function tb(o,e){const t=Pl(e,this.size,4);o.uniform4fv(this.addr,t)}function nb(o,e){const t=Pl(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function ib(o,e){const t=Pl(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function rb(o,e){const t=Pl(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function sb(o,e){o.uniform1iv(this.addr,e)}function ob(o,e){o.uniform2iv(this.addr,e)}function ab(o,e){o.uniform3iv(this.addr,e)}function lb(o,e){o.uniform4iv(this.addr,e)}function ub(o,e){o.uniform1uiv(this.addr,e)}function cb(o,e){o.uniform2uiv(this.addr,e)}function fb(o,e){o.uniform3uiv(this.addr,e)}function db(o,e){o.uniform4uiv(this.addr,e)}function hb(o,e,t){const n=this.cache,r=e.length,a=Ld(t,r);Fn(n,a)||(o.uniform1iv(this.addr,a),On(n,a));for(let l=0;l!==r;++l)t.setTexture2D(e[l]||DM,a[l])}function pb(o,e,t){const n=this.cache,r=e.length,a=Ld(t,r);Fn(n,a)||(o.uniform1iv(this.addr,a),On(n,a));for(let l=0;l!==r;++l)t.setTexture3D(e[l]||UM,a[l])}function mb(o,e,t){const n=this.cache,r=e.length,a=Ld(t,r);Fn(n,a)||(o.uniform1iv(this.addr,a),On(n,a));for(let l=0;l!==r;++l)t.setTextureCube(e[l]||FM,a[l])}function gb(o,e,t){const n=this.cache,r=e.length,a=Ld(t,r);Fn(n,a)||(o.uniform1iv(this.addr,a),On(n,a));for(let l=0;l!==r;++l)t.setTexture2DArray(e[l]||IM,a[l])}function _b(o){switch(o){case 5126:return Q2;case 35664:return J2;case 35665:return eb;case 35666:return tb;case 35674:return nb;case 35675:return ib;case 35676:return rb;case 5124:case 35670:return sb;case 35667:case 35671:return ob;case 35668:case 35672:return ab;case 35669:case 35673:return lb;case 5125:return ub;case 36294:return cb;case 36295:return fb;case 36296:return db;case 35678:case 36198:case 36298:case 36306:case 35682:return hb;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}class vb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z2(t.type)}}class xb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_b(t.type)}}class yb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let a=0,l=r.length;a!==l;++a){const c=r[a];c.setValue(e,t[c.id],n)}}}const rm=/(\w+)(\])?(\[|\.)?/g;function dy(o,e){o.seq.push(e),o.map[e.id]=e}function Sb(o,e,t){const n=o.name,r=n.length;for(rm.lastIndex=0;;){const a=rm.exec(n),l=rm.lastIndex;let c=a[1];const f=a[2]==="]",h=a[3];if(f&&(c=c|0),h===void 0||h==="["&&l+2===r){dy(t,h===void 0?new vb(c,o,e):new xb(c,o,e));break}else{let g=t.map[c];g===void 0&&(g=new yb(c),dy(t,g)),t=g}}}class ad{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const a=e.getActiveUniform(t,r),l=e.getUniformLocation(t,a.name);Sb(a,l,this)}}setValue(e,t,n,r){const a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,l=t.length;a!==l;++a){const c=t[a],f=n[c.id];f.needsUpdate!==!1&&c.setValue(e,f.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,a=e.length;r!==a;++r){const l=e[r];l.id in t&&n.push(l)}return n}}function hy(o,e,t){const n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),n}const Mb=37297;let Eb=0;function wb(o,e){const t=o.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let l=r;l<a;l++){const c=l+1;n.push(`${c===e?">":" "} ${c}: ${t[l]}`)}return n.join(`
`)}const py=new Rt;function Tb(o){Ht._getMatrix(py,Ht.workingColorSpace,o);const e=`mat3( ${py.elements.map(t=>t.toFixed(4))} )`;switch(Ht.getTransfer(o)){case Pd:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function my(o,e,t){const n=o.getShaderParameter(e,o.COMPILE_STATUS),r=o.getShaderInfoLog(e).trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+wb(o.getShaderSource(e),l)}else return r}function Ab(o,e){const t=Tb(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cb(o,e){let t;switch(e){case GT:t="Linear";break;case WT:t="Reinhard";break;case jT:t="Cineon";break;case XT:t="ACESFilmic";break;case qT:t="AgX";break;case $T:t="Neutral";break;case YT:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hf=new ue;function Rb(){Ht.getLuminanceCoefficients(Hf);const o=Hf.x.toFixed(4),e=Hf.y.toFixed(4),t=Hf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bb(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cu).join(`
`)}function Pb(o){const e=[];for(const t in o){const n=o[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Nb(o,e){const t={},n=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const a=o.getActiveAttrib(e,r),l=a.name;let c=1;a.type===o.FLOAT_MAT2&&(c=2),a.type===o.FLOAT_MAT3&&(c=3),a.type===o.FLOAT_MAT4&&(c=4),t[l]={type:a.type,location:o.getAttribLocation(e,l),locationSize:c}}return t}function Cu(o){return o!==""}function gy(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _y(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tg(o){return o.replace(Lb,Ib)}const Db=new Map;function Ib(o,e){let t=bt[e];if(t===void 0){const n=Db.get(e);if(n!==void 0)t=bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tg(t)}const Ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vy(o){return o.replace(Ub,Fb)}function Fb(o,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function xy(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function Ob(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===iM?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===wT?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ms&&(e="SHADOWMAP_TYPE_VSM"),e}function kb(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Sl:case Ml:e="ENVMAP_TYPE_CUBE";break;case bd:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zb(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Ml:e="ENVMAP_MODE_REFRACTION";break}return e}function Bb(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case rM:e="ENVMAP_BLENDING_MULTIPLY";break;case HT:e="ENVMAP_BLENDING_MIX";break;case VT:e="ENVMAP_BLENDING_ADD";break}return e}function Hb(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Vb(o,e,t,n){const r=o.getContext(),a=t.defines;let l=t.vertexShader,c=t.fragmentShader;const f=Ob(t),h=kb(t),p=zb(t),g=Bb(t),_=Hb(t),m=bb(t),E=Pb(a),S=r.createProgram();let y,x,P=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Cu).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Cu).join(`
`),x.length>0&&(x+=`
`)):(y=[xy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cu).join(`
`),x=[xy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ho?"#define TONE_MAPPING":"",t.toneMapping!==ho?bt.tonemapping_pars_fragment:"",t.toneMapping!==ho?Cb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,Ab("linearToOutputTexel",t.outputColorSpace),Rb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cu).join(`
`)),l=Tg(l),l=gy(l,t),l=_y(l,t),c=Tg(c),c=gy(c,t),c=_y(c,t),l=vy(l),c=vy(c),t.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,y=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",t.glslVersion===Lx?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const R=P+y+l,T=P+x+c,F=hy(r,r.VERTEX_SHADER,R),U=hy(r,r.FRAGMENT_SHADER,T);r.attachShader(S,F),r.attachShader(S,U),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function N(H){if(o.debug.checkShaderErrors){const X=r.getProgramInfoLog(S).trim(),K=r.getShaderInfoLog(F).trim(),se=r.getShaderInfoLog(U).trim();let ce=!0,ee=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(ce=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(r,S,F,U);else{const J=my(r,F,"vertex"),V=my(r,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+X+`
`+J+`
`+V)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(K===""||se==="")&&(ee=!1);ee&&(H.diagnostics={runnable:ce,programLog:X,vertexShader:{log:K,prefix:y},fragmentShader:{log:se,prefix:x}})}r.deleteShader(F),r.deleteShader(U),k=new ad(r,S),b=Nb(r,S)}let k;this.getUniforms=function(){return k===void 0&&N(this),k};let b;this.getAttributes=function(){return b===void 0&&N(this),b};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(S,Mb)),A},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Eb++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=F,this.fragmentShader=U,this}let Gb=0;class Wb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(n),l=this._getShaderCacheForMaterial(e);return l.has(r)===!1&&(l.add(r),r.usedTimes++),l.has(a)===!1&&(l.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new jb(e),t.set(e,n)),n}}class jb{constructor(e){this.id=Gb++,this.code=e,this.usedTimes=0}}function Xb(o,e,t,n,r,a,l){const c=new SM,f=new Wb,h=new Set,p=[],g=r.logarithmicDepthBuffer,_=r.vertexTextures;let m=r.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(b){return h.add(b),b===0?"uv":`uv${b}`}function y(b,A,H,X,K){const se=X.fog,ce=K.geometry,ee=b.isMeshStandardMaterial?X.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||ee),V=J&&J.mapping===bd?J.image.height:null,le=E[b.type];b.precision!==null&&(m=r.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const I=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,z=I!==void 0?I.length:0;let oe=0;ce.morphAttributes.position!==void 0&&(oe=1),ce.morphAttributes.normal!==void 0&&(oe=2),ce.morphAttributes.color!==void 0&&(oe=3);let Ue,Q,me,he;if(le){const He=Xr[le];Ue=He.vertexShader,Q=He.fragmentShader}else Ue=b.vertexShader,Q=b.fragmentShader,f.update(b),me=f.getVertexShaderID(b),he=f.getFragmentShaderID(b);const ge=o.getRenderTarget(),Se=o.state.buffers.depth.getReversed(),we=K.isInstancedMesh===!0,Ye=K.isBatchedMesh===!0,_t=!!b.map,rt=!!b.matcap,Le=!!J,j=!!b.aoMap,Dt=!!b.lightMap,Qe=!!b.bumpMap,Z=!!b.normalMap,je=!!b.displacementMap,Et=!!b.emissiveMap,qe=!!b.metalnessMap,O=!!b.roughnessMap,L=b.anisotropy>0,ne=b.clearcoat>0,xe=b.dispersion>0,_e=b.iridescence>0,pe=b.sheen>0,Ce=b.transmission>0,be=L&&!!b.anisotropyMap,Fe=ne&&!!b.clearcoatMap,ut=ne&&!!b.clearcoatNormalMap,Ee=ne&&!!b.clearcoatRoughnessMap,Pe=_e&&!!b.iridescenceMap,st=_e&&!!b.iridescenceThicknessMap,tt=pe&&!!b.sheenColorMap,ke=pe&&!!b.sheenRoughnessMap,ft=!!b.specularMap,lt=!!b.specularColorMap,At=!!b.specularIntensityMap,G=Ce&&!!b.transmissionMap,De=Ce&&!!b.thicknessMap,de=!!b.gradientMap,ve=!!b.alphaMap,Ie=b.alphaTest>0,Oe=!!b.alphaHash,mt=!!b.extensions;let Ot=ho;b.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Ot=o.toneMapping);const on={shaderID:le,shaderType:b.type,shaderName:b.name,vertexShader:Ue,fragmentShader:Q,defines:b.defines,customVertexShaderID:me,customFragmentShaderID:he,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Ye,batchingColor:Ye&&K._colorsTexture!==null,instancing:we,instancingColor:we&&K.instanceColor!==null,instancingMorph:we&&K.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ge===null?o.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Cl,alphaToCoverage:!!b.alphaToCoverage,map:_t,matcap:rt,envMap:Le,envMapMode:Le&&J.mapping,envMapCubeUVHeight:V,aoMap:j,lightMap:Dt,bumpMap:Qe,normalMap:Z,displacementMap:_&&je,emissiveMap:Et,normalMapObjectSpace:Z&&b.normalMapType===eA,normalMapTangentSpace:Z&&b.normalMapType===JT,metalnessMap:qe,roughnessMap:O,anisotropy:L,anisotropyMap:be,clearcoat:ne,clearcoatMap:Fe,clearcoatNormalMap:ut,clearcoatRoughnessMap:Ee,dispersion:xe,iridescence:_e,iridescenceMap:Pe,iridescenceThicknessMap:st,sheen:pe,sheenColorMap:tt,sheenRoughnessMap:ke,specularMap:ft,specularColorMap:lt,specularIntensityMap:At,transmission:Ce,transmissionMap:G,thicknessMap:De,gradientMap:de,opaque:b.transparent===!1&&b.blending===cl&&b.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ie,alphaHash:Oe,combine:b.combine,mapUv:_t&&S(b.map.channel),aoMapUv:j&&S(b.aoMap.channel),lightMapUv:Dt&&S(b.lightMap.channel),bumpMapUv:Qe&&S(b.bumpMap.channel),normalMapUv:Z&&S(b.normalMap.channel),displacementMapUv:je&&S(b.displacementMap.channel),emissiveMapUv:Et&&S(b.emissiveMap.channel),metalnessMapUv:qe&&S(b.metalnessMap.channel),roughnessMapUv:O&&S(b.roughnessMap.channel),anisotropyMapUv:be&&S(b.anisotropyMap.channel),clearcoatMapUv:Fe&&S(b.clearcoatMap.channel),clearcoatNormalMapUv:ut&&S(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&S(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&S(b.iridescenceMap.channel),iridescenceThicknessMapUv:st&&S(b.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&S(b.sheenColorMap.channel),sheenRoughnessMapUv:ke&&S(b.sheenRoughnessMap.channel),specularMapUv:ft&&S(b.specularMap.channel),specularColorMapUv:lt&&S(b.specularColorMap.channel),specularIntensityMapUv:At&&S(b.specularIntensityMap.channel),transmissionMapUv:G&&S(b.transmissionMap.channel),thicknessMapUv:De&&S(b.thicknessMap.channel),alphaMapUv:ve&&S(b.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(Z||L),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ce.attributes.uv&&(_t||ve),fog:!!se,useFog:b.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Se,skinning:K.isSkinnedMesh===!0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:oe,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ot,decodeVideoTexture:_t&&b.map.isVideoTexture===!0&&Ht.getTransfer(b.map.colorSpace)===Jt,decodeVideoTextureEmissive:Et&&b.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(b.emissiveMap.colorSpace)===Jt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xs,flipSided:b.side===ki,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:mt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&b.extensions.multiDraw===!0||Ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return on.vertexUv1s=h.has(1),on.vertexUv2s=h.has(2),on.vertexUv3s=h.has(3),h.clear(),on}function x(b){const A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(const H in b.defines)A.push(H),A.push(b.defines[H]);return b.isRawShaderMaterial===!1&&(P(A,b),R(A,b),A.push(o.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function P(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function R(b,A){c.disableAll(),A.supportsVertexTextures&&c.enable(0),A.instancing&&c.enable(1),A.instancingColor&&c.enable(2),A.instancingMorph&&c.enable(3),A.matcap&&c.enable(4),A.envMap&&c.enable(5),A.normalMapObjectSpace&&c.enable(6),A.normalMapTangentSpace&&c.enable(7),A.clearcoat&&c.enable(8),A.iridescence&&c.enable(9),A.alphaTest&&c.enable(10),A.vertexColors&&c.enable(11),A.vertexAlphas&&c.enable(12),A.vertexUv1s&&c.enable(13),A.vertexUv2s&&c.enable(14),A.vertexUv3s&&c.enable(15),A.vertexTangents&&c.enable(16),A.anisotropy&&c.enable(17),A.alphaHash&&c.enable(18),A.batching&&c.enable(19),A.dispersion&&c.enable(20),A.batchingColor&&c.enable(21),b.push(c.mask),c.disableAll(),A.fog&&c.enable(0),A.useFog&&c.enable(1),A.flatShading&&c.enable(2),A.logarithmicDepthBuffer&&c.enable(3),A.reverseDepthBuffer&&c.enable(4),A.skinning&&c.enable(5),A.morphTargets&&c.enable(6),A.morphNormals&&c.enable(7),A.morphColors&&c.enable(8),A.premultipliedAlpha&&c.enable(9),A.shadowMapEnabled&&c.enable(10),A.doubleSided&&c.enable(11),A.flipSided&&c.enable(12),A.useDepthPacking&&c.enable(13),A.dithering&&c.enable(14),A.transmission&&c.enable(15),A.sheen&&c.enable(16),A.opaque&&c.enable(17),A.pointsUvs&&c.enable(18),A.decodeVideoTexture&&c.enable(19),A.decodeVideoTextureEmissive&&c.enable(20),A.alphaToCoverage&&c.enable(21),b.push(c.mask)}function T(b){const A=E[b.type];let H;if(A){const X=Xr[A];H=bA.clone(X.uniforms)}else H=b.uniforms;return H}function F(b,A){let H;for(let X=0,K=p.length;X<K;X++){const se=p[X];if(se.cacheKey===A){H=se,++H.usedTimes;break}}return H===void 0&&(H=new Vb(o,A,b,a),p.push(H)),H}function U(b){if(--b.usedTimes===0){const A=p.indexOf(b);p[A]=p[p.length-1],p.pop(),b.destroy()}}function N(b){f.remove(b)}function k(){f.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:T,acquireProgram:F,releaseProgram:U,releaseShaderCache:N,programs:p,dispose:k}}function Yb(){let o=new WeakMap;function e(l){return o.has(l)}function t(l){let c=o.get(l);return c===void 0&&(c={},o.set(l,c)),c}function n(l){o.delete(l)}function r(l,c,f){o.get(l)[c]=f}function a(){o=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function qb(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function yy(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Sy(){const o=[];let e=0;const t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function l(g,_,m,E,S,y){let x=o[e];return x===void 0?(x={id:g.id,object:g,geometry:_,material:m,groupOrder:E,renderOrder:g.renderOrder,z:S,group:y},o[e]=x):(x.id=g.id,x.object=g,x.geometry=_,x.material=m,x.groupOrder=E,x.renderOrder=g.renderOrder,x.z=S,x.group=y),e++,x}function c(g,_,m,E,S,y){const x=l(g,_,m,E,S,y);m.transmission>0?n.push(x):m.transparent===!0?r.push(x):t.push(x)}function f(g,_,m,E,S,y){const x=l(g,_,m,E,S,y);m.transmission>0?n.unshift(x):m.transparent===!0?r.unshift(x):t.unshift(x)}function h(g,_){t.length>1&&t.sort(g||qb),n.length>1&&n.sort(_||yy),r.length>1&&r.sort(_||yy)}function p(){for(let g=e,_=o.length;g<_;g++){const m=o[g];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:c,unshift:f,finish:p,sort:h}}function $b(){let o=new WeakMap;function e(n,r){const a=o.get(n);let l;return a===void 0?(l=new Sy,o.set(n,[l])):r>=a.length?(l=new Sy,a.push(l)):l=a[r],l}function t(){o=new WeakMap}return{get:e,dispose:t}}function Kb(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ue,color:new Zt};break;case"SpotLight":t={position:new ue,direction:new ue,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ue,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ue,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":t={color:new Zt,position:new ue,halfWidth:new ue,halfHeight:new ue};break}return o[e.id]=t,t}}}function Zb(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let Qb=0;function Jb(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function eP(o){const e=new Kb,t=Zb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new ue);const r=new ue,a=new xn,l=new xn;function c(h){let p=0,g=0,_=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,E=0,S=0,y=0,x=0,P=0,R=0,T=0,F=0,U=0,N=0;h.sort(Jb);for(let b=0,A=h.length;b<A;b++){const H=h[b],X=H.color,K=H.intensity,se=H.distance,ce=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)p+=X.r*K,g+=X.g*K,_+=X.b*K;else if(H.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(H.sh.coefficients[ee],K);N++}else if(H.isDirectionalLight){const ee=e.get(H);if(ee.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const J=H.shadow,V=t.get(H);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=ce,n.directionalShadowMatrix[m]=H.shadow.matrix,P++}n.directional[m]=ee,m++}else if(H.isSpotLight){const ee=e.get(H);ee.position.setFromMatrixPosition(H.matrixWorld),ee.color.copy(X).multiplyScalar(K),ee.distance=se,ee.coneCos=Math.cos(H.angle),ee.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),ee.decay=H.decay,n.spot[S]=ee;const J=H.shadow;if(H.map&&(n.spotLightMap[F]=H.map,F++,J.updateMatrices(H),H.castShadow&&U++),n.spotLightMatrix[S]=J.matrix,H.castShadow){const V=t.get(H);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[S]=V,n.spotShadowMap[S]=ce,T++}S++}else if(H.isRectAreaLight){const ee=e.get(H);ee.color.copy(X).multiplyScalar(K),ee.halfWidth.set(H.width*.5,0,0),ee.halfHeight.set(0,H.height*.5,0),n.rectArea[y]=ee,y++}else if(H.isPointLight){const ee=e.get(H);if(ee.color.copy(H.color).multiplyScalar(H.intensity),ee.distance=H.distance,ee.decay=H.decay,H.castShadow){const J=H.shadow,V=t.get(H);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[E]=V,n.pointShadowMap[E]=ce,n.pointShadowMatrix[E]=H.shadow.matrix,R++}n.point[E]=ee,E++}else if(H.isHemisphereLight){const ee=e.get(H);ee.skyColor.copy(H.color).multiplyScalar(K),ee.groundColor.copy(H.groundColor).multiplyScalar(K),n.hemi[x]=ee,x++}}y>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=g,n.ambient[2]=_;const k=n.hash;(k.directionalLength!==m||k.pointLength!==E||k.spotLength!==S||k.rectAreaLength!==y||k.hemiLength!==x||k.numDirectionalShadows!==P||k.numPointShadows!==R||k.numSpotShadows!==T||k.numSpotMaps!==F||k.numLightProbes!==N)&&(n.directional.length=m,n.spot.length=S,n.rectArea.length=y,n.point.length=E,n.hemi.length=x,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=P,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=T+F-U,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=N,k.directionalLength=m,k.pointLength=E,k.spotLength=S,k.rectAreaLength=y,k.hemiLength=x,k.numDirectionalShadows=P,k.numPointShadows=R,k.numSpotShadows=T,k.numSpotMaps=F,k.numLightProbes=N,n.version=Qb++)}function f(h,p){let g=0,_=0,m=0,E=0,S=0;const y=p.matrixWorldInverse;for(let x=0,P=h.length;x<P;x++){const R=h[x];if(R.isDirectionalLight){const T=n.directional[g];T.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(y),g++}else if(R.isSpotLight){const T=n.spot[m];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(y),T.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(y),m++}else if(R.isRectAreaLight){const T=n.rectArea[E];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(y),l.identity(),a.copy(R.matrixWorld),a.premultiply(y),l.extractRotation(a),T.halfWidth.set(R.width*.5,0,0),T.halfHeight.set(0,R.height*.5,0),T.halfWidth.applyMatrix4(l),T.halfHeight.applyMatrix4(l),E++}else if(R.isPointLight){const T=n.point[_];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(y),_++}else if(R.isHemisphereLight){const T=n.hemi[S];T.direction.setFromMatrixPosition(R.matrixWorld),T.direction.transformDirection(y),S++}}}return{setup:c,setupView:f,state:n}}function My(o){const e=new eP(o),t=[],n=[];function r(p){h.camera=p,t.length=0,n.length=0}function a(p){t.push(p)}function l(p){n.push(p)}function c(){e.setup(t)}function f(p){e.setupView(t,p)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:c,setupLightsView:f,pushLight:a,pushShadow:l}}function tP(o){let e=new WeakMap;function t(r,a=0){const l=e.get(r);let c;return l===void 0?(c=new My(o),e.set(r,[c])):a>=l.length?(c=new My(o),l.push(c)):c=l[a],c}function n(){e=new WeakMap}return{get:t,dispose:n}}class nP extends tc{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ZT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class iP extends tc{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const rP=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sP=`uniform sampler2D shadow_pass;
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
}`;function oP(o,e,t){let n=new bM;const r=new Wt,a=new Wt,l=new wn,c=new nP({depthPacking:QT}),f=new iP,h={},p=t.maxTextureSize,g={[xo]:ki,[ki]:xo,[xs]:xs},_=new es({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:rP,fragmentShader:sP}),m=_.clone();m.defines.HORIZONTAL_PASS=1;const E=new Er;E.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new Sr(E,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iM;let x=this.type;this.render=function(U,N,k){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;const b=o.getRenderTarget(),A=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),X=o.state;X.setBlending(fo),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const K=x!==ms&&this.type===ms,se=x===ms&&this.type!==ms;for(let ce=0,ee=U.length;ce<ee;ce++){const J=U[ce],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const le=V.getFrameExtents();if(r.multiply(le),a.copy(V.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(a.x=Math.floor(p/le.x),r.x=a.x*le.x,V.mapSize.x=a.x),r.y>p&&(a.y=Math.floor(p/le.y),r.y=a.y*le.y,V.mapSize.y=a.y)),V.map===null||K===!0||se===!0){const z=this.type!==ms?{minFilter:Si,magFilter:Si}:{};V.map!==null&&V.map.dispose(),V.map=new yo(r.x,r.y,z),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}o.setRenderTarget(V.map),o.clear();const I=V.getViewportCount();for(let z=0;z<I;z++){const oe=V.getViewport(z);l.set(a.x*oe.x,a.y*oe.y,a.x*oe.z,a.y*oe.w),X.viewport(l),V.updateMatrices(J,z),n=V.getFrustum(),T(N,k,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===ms&&P(V,k),V.needsUpdate=!1}x=this.type,y.needsUpdate=!1,o.setRenderTarget(b,A,H)};function P(U,N){const k=e.update(S);_.defines.VSM_SAMPLES!==U.blurSamples&&(_.defines.VSM_SAMPLES=U.blurSamples,m.defines.VSM_SAMPLES=U.blurSamples,_.needsUpdate=!0,m.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new yo(r.x,r.y)),_.uniforms.shadow_pass.value=U.map.texture,_.uniforms.resolution.value=U.mapSize,_.uniforms.radius.value=U.radius,o.setRenderTarget(U.mapPass),o.clear(),o.renderBufferDirect(N,null,k,_,S,null),m.uniforms.shadow_pass.value=U.mapPass.texture,m.uniforms.resolution.value=U.mapSize,m.uniforms.radius.value=U.radius,o.setRenderTarget(U.map),o.clear(),o.renderBufferDirect(N,null,k,m,S,null)}function R(U,N,k,b){let A=null;const H=k.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(H!==void 0)A=H;else if(A=k.isPointLight===!0?f:c,o.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){const X=A.uuid,K=N.uuid;let se=h[X];se===void 0&&(se={},h[X]=se);let ce=se[K];ce===void 0&&(ce=A.clone(),se[K]=ce,N.addEventListener("dispose",F)),A=ce}if(A.visible=N.visible,A.wireframe=N.wireframe,b===ms?A.side=N.shadowSide!==null?N.shadowSide:N.side:A.side=N.shadowSide!==null?N.shadowSide:g[N.side],A.alphaMap=N.alphaMap,A.alphaTest=N.alphaTest,A.map=N.map,A.clipShadows=N.clipShadows,A.clippingPlanes=N.clippingPlanes,A.clipIntersection=N.clipIntersection,A.displacementMap=N.displacementMap,A.displacementScale=N.displacementScale,A.displacementBias=N.displacementBias,A.wireframeLinewidth=N.wireframeLinewidth,A.linewidth=N.linewidth,k.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const X=o.properties.get(A);X.light=k}return A}function T(U,N,k,b,A){if(U.visible===!1)return;if(U.layers.test(N.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&A===ms)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,U.matrixWorld);const K=e.update(U),se=U.material;if(Array.isArray(se)){const ce=K.groups;for(let ee=0,J=ce.length;ee<J;ee++){const V=ce[ee],le=se[V.materialIndex];if(le&&le.visible){const I=R(U,le,b,A);U.onBeforeShadow(o,U,N,k,K,I,V),o.renderBufferDirect(k,null,K,I,U,V),U.onAfterShadow(o,U,N,k,K,I,V)}}}else if(se.visible){const ce=R(U,se,b,A);U.onBeforeShadow(o,U,N,k,K,ce,null),o.renderBufferDirect(k,null,K,ce,U,null),U.onAfterShadow(o,U,N,k,K,ce,null)}}const X=U.children;for(let K=0,se=X.length;K<se;K++)T(X[K],N,k,b,A)}function F(U){U.target.removeEventListener("dispose",F);for(const k in h){const b=h[k],A=U.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}const aP={[Hm]:Vm,[Gm]:Xm,[Wm]:Ym,[yl]:jm,[Vm]:Hm,[Xm]:Gm,[Ym]:Wm,[jm]:yl};function lP(o,e){function t(){let G=!1;const De=new wn;let de=null;const ve=new wn(0,0,0,0);return{setMask:function(Ie){de!==Ie&&!G&&(o.colorMask(Ie,Ie,Ie,Ie),de=Ie)},setLocked:function(Ie){G=Ie},setClear:function(Ie,Oe,mt,Ot,on){on===!0&&(Ie*=Ot,Oe*=Ot,mt*=Ot),De.set(Ie,Oe,mt,Ot),ve.equals(De)===!1&&(o.clearColor(Ie,Oe,mt,Ot),ve.copy(De))},reset:function(){G=!1,de=null,ve.set(-1,0,0,0)}}}function n(){let G=!1,De=!1,de=null,ve=null,Ie=null;return{setReversed:function(Oe){if(De!==Oe){const mt=e.get("EXT_clip_control");De?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT);const Ot=Ie;Ie=null,this.setClear(Ot)}De=Oe},getReversed:function(){return De},setTest:function(Oe){Oe?ge(o.DEPTH_TEST):Se(o.DEPTH_TEST)},setMask:function(Oe){de!==Oe&&!G&&(o.depthMask(Oe),de=Oe)},setFunc:function(Oe){if(De&&(Oe=aP[Oe]),ve!==Oe){switch(Oe){case Hm:o.depthFunc(o.NEVER);break;case Vm:o.depthFunc(o.ALWAYS);break;case Gm:o.depthFunc(o.LESS);break;case yl:o.depthFunc(o.LEQUAL);break;case Wm:o.depthFunc(o.EQUAL);break;case jm:o.depthFunc(o.GEQUAL);break;case Xm:o.depthFunc(o.GREATER);break;case Ym:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}ve=Oe}},setLocked:function(Oe){G=Oe},setClear:function(Oe){Ie!==Oe&&(De&&(Oe=1-Oe),o.clearDepth(Oe),Ie=Oe)},reset:function(){G=!1,de=null,ve=null,Ie=null,De=!1}}}function r(){let G=!1,De=null,de=null,ve=null,Ie=null,Oe=null,mt=null,Ot=null,on=null;return{setTest:function(He){G||(He?ge(o.STENCIL_TEST):Se(o.STENCIL_TEST))},setMask:function(He){De!==He&&!G&&(o.stencilMask(He),De=He)},setFunc:function(He,Je,xt){(de!==He||ve!==Je||Ie!==xt)&&(o.stencilFunc(He,Je,xt),de=He,ve=Je,Ie=xt)},setOp:function(He,Je,xt){(Oe!==He||mt!==Je||Ot!==xt)&&(o.stencilOp(He,Je,xt),Oe=He,mt=Je,Ot=xt)},setLocked:function(He){G=He},setClear:function(He){on!==He&&(o.clearStencil(He),on=He)},reset:function(){G=!1,De=null,de=null,ve=null,Ie=null,Oe=null,mt=null,Ot=null,on=null}}}const a=new t,l=new n,c=new r,f=new WeakMap,h=new WeakMap;let p={},g={},_=new WeakMap,m=[],E=null,S=!1,y=null,x=null,P=null,R=null,T=null,F=null,U=null,N=new Zt(0,0,0),k=0,b=!1,A=null,H=null,X=null,K=null,se=null;const ce=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ee=!1,J=0;const V=o.getParameter(o.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),ee=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),ee=J>=2);let le=null,I={};const z=o.getParameter(o.SCISSOR_BOX),oe=o.getParameter(o.VIEWPORT),Ue=new wn().fromArray(z),Q=new wn().fromArray(oe);function me(G,De,de,ve){const Ie=new Uint8Array(4),Oe=o.createTexture();o.bindTexture(G,Oe),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let mt=0;mt<de;mt++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(De,0,o.RGBA,1,1,ve,0,o.RGBA,o.UNSIGNED_BYTE,Ie):o.texImage2D(De+mt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ie);return Oe}const he={};he[o.TEXTURE_2D]=me(o.TEXTURE_2D,o.TEXTURE_2D,1),he[o.TEXTURE_CUBE_MAP]=me(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[o.TEXTURE_2D_ARRAY]=me(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),he[o.TEXTURE_3D]=me(o.TEXTURE_3D,o.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ge(o.DEPTH_TEST),l.setFunc(yl),Qe(!1),Z(Ax),ge(o.CULL_FACE),j(fo);function ge(G){p[G]!==!0&&(o.enable(G),p[G]=!0)}function Se(G){p[G]!==!1&&(o.disable(G),p[G]=!1)}function we(G,De){return g[G]!==De?(o.bindFramebuffer(G,De),g[G]=De,G===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=De),G===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=De),!0):!1}function Ye(G,De){let de=m,ve=!1;if(G){de=_.get(De),de===void 0&&(de=[],_.set(De,de));const Ie=G.textures;if(de.length!==Ie.length||de[0]!==o.COLOR_ATTACHMENT0){for(let Oe=0,mt=Ie.length;Oe<mt;Oe++)de[Oe]=o.COLOR_ATTACHMENT0+Oe;de.length=Ie.length,ve=!0}}else de[0]!==o.BACK&&(de[0]=o.BACK,ve=!0);ve&&o.drawBuffers(de)}function _t(G){return E!==G?(o.useProgram(G),E=G,!0):!1}const rt={[ys]:o.FUNC_ADD,[TT]:o.FUNC_SUBTRACT,[AT]:o.FUNC_REVERSE_SUBTRACT};rt[CT]=o.MIN,rt[RT]=o.MAX;const Le={[bT]:o.ZERO,[Tu]:o.ONE,[PT]:o.SRC_COLOR,[zm]:o.SRC_ALPHA,[FT]:o.SRC_ALPHA_SATURATE,[IT]:o.DST_COLOR,[LT]:o.DST_ALPHA,[NT]:o.ONE_MINUS_SRC_COLOR,[Bm]:o.ONE_MINUS_SRC_ALPHA,[UT]:o.ONE_MINUS_DST_COLOR,[DT]:o.ONE_MINUS_DST_ALPHA,[OT]:o.CONSTANT_COLOR,[kT]:o.ONE_MINUS_CONSTANT_COLOR,[zT]:o.CONSTANT_ALPHA,[BT]:o.ONE_MINUS_CONSTANT_ALPHA};function j(G,De,de,ve,Ie,Oe,mt,Ot,on,He){if(G===fo){S===!0&&(Se(o.BLEND),S=!1);return}if(S===!1&&(ge(o.BLEND),S=!0),G!==km){if(G!==y||He!==b){if((x!==ys||T!==ys)&&(o.blendEquation(o.FUNC_ADD),x=ys,T=ys),He)switch(G){case cl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Cx:o.blendFunc(o.ONE,o.ONE);break;case Rx:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case bx:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case cl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Cx:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Rx:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case bx:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}P=null,R=null,F=null,U=null,N.set(0,0,0),k=0,y=G,b=He}return}Ie=Ie||De,Oe=Oe||de,mt=mt||ve,(De!==x||Ie!==T)&&(o.blendEquationSeparate(rt[De],rt[Ie]),x=De,T=Ie),(de!==P||ve!==R||Oe!==F||mt!==U)&&(o.blendFuncSeparate(Le[de],Le[ve],Le[Oe],Le[mt]),P=de,R=ve,F=Oe,U=mt),(Ot.equals(N)===!1||on!==k)&&(o.blendColor(Ot.r,Ot.g,Ot.b,on),N.copy(Ot),k=on),y=G,b=!1}function Dt(G,De){G.side===xs?Se(o.CULL_FACE):ge(o.CULL_FACE);let de=G.side===ki;De&&(de=!de),Qe(de),G.blending===cl&&G.transparent===!1?j(fo):j(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),l.setFunc(G.depthFunc),l.setTest(G.depthTest),l.setMask(G.depthWrite),a.setMask(G.colorWrite);const ve=G.stencilWrite;c.setTest(ve),ve&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Et(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ge(o.SAMPLE_ALPHA_TO_COVERAGE):Se(o.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(G){A!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),A=G)}function Z(G){G!==MT?(ge(o.CULL_FACE),G!==H&&(G===Ax?o.cullFace(o.BACK):G===ET?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Se(o.CULL_FACE),H=G}function je(G){G!==X&&(ee&&o.lineWidth(G),X=G)}function Et(G,De,de){G?(ge(o.POLYGON_OFFSET_FILL),(K!==De||se!==de)&&(o.polygonOffset(De,de),K=De,se=de)):Se(o.POLYGON_OFFSET_FILL)}function qe(G){G?ge(o.SCISSOR_TEST):Se(o.SCISSOR_TEST)}function O(G){G===void 0&&(G=o.TEXTURE0+ce-1),le!==G&&(o.activeTexture(G),le=G)}function L(G,De,de){de===void 0&&(le===null?de=o.TEXTURE0+ce-1:de=le);let ve=I[de];ve===void 0&&(ve={type:void 0,texture:void 0},I[de]=ve),(ve.type!==G||ve.texture!==De)&&(le!==de&&(o.activeTexture(de),le=de),o.bindTexture(G,De||he[G]),ve.type=G,ve.texture=De)}function ne(){const G=I[le];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function xe(){try{o.compressedTexImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{o.compressedTexImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pe(){try{o.texSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{o.texSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Fe(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{o.texStorage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(){try{o.texStorage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pe(){try{o.texImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{o.texImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function tt(G){Ue.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),Ue.copy(G))}function ke(G){Q.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),Q.copy(G))}function ft(G,De){let de=h.get(De);de===void 0&&(de=new WeakMap,h.set(De,de));let ve=de.get(G);ve===void 0&&(ve=o.getUniformBlockIndex(De,G.name),de.set(G,ve))}function lt(G,De){const ve=h.get(De).get(G);f.get(De)!==ve&&(o.uniformBlockBinding(De,ve,G.__bindingPointIndex),f.set(De,ve))}function At(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),l.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),p={},le=null,I={},g={},_=new WeakMap,m=[],E=null,S=!1,y=null,x=null,P=null,R=null,T=null,F=null,U=null,N=new Zt(0,0,0),k=0,b=!1,A=null,H=null,X=null,K=null,se=null,Ue.set(0,0,o.canvas.width,o.canvas.height),Q.set(0,0,o.canvas.width,o.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ge,disable:Se,bindFramebuffer:we,drawBuffers:Ye,useProgram:_t,setBlending:j,setMaterial:Dt,setFlipSided:Qe,setCullFace:Z,setLineWidth:je,setPolygonOffset:Et,setScissorTest:qe,activeTexture:O,bindTexture:L,unbindTexture:ne,compressedTexImage2D:xe,compressedTexImage3D:_e,texImage2D:Pe,texImage3D:st,updateUBOMapping:ft,uniformBlockBinding:lt,texStorage2D:ut,texStorage3D:Ee,texSubImage2D:pe,texSubImage3D:Ce,compressedTexSubImage2D:be,compressedTexSubImage3D:Fe,scissor:tt,viewport:ke,reset:At}}function Ey(o,e,t,n){const r=uP(n);switch(t){case uM:return o*e;case fM:return o*e;case dM:return o*e*2;case hM:return o*e/r.components*r.byteLength;case s_:return o*e/r.components*r.byteLength;case pM:return o*e*2/r.components*r.byteLength;case o_:return o*e*2/r.components*r.byteLength;case cM:return o*e*3/r.components*r.byteLength;case yr:return o*e*4/r.components*r.byteLength;case a_:return o*e*4/r.components*r.byteLength;case nd:case id:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case rd:case sd:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Jm:case tg:return Math.max(o,16)*Math.max(e,8)/4;case Qm:case eg:return Math.max(o,8)*Math.max(e,8)/2;case ng:case ig:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case rg:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case sg:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case og:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case ag:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case lg:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case ug:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case cg:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case fg:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case dg:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case hg:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case pg:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case mg:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case gg:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case _g:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case vg:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case od:case xg:case yg:return Math.ceil(o/4)*Math.ceil(e/4)*16;case mM:case Sg:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Mg:case Eg:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uP(o){switch(o){case Jr:case oM:return{byteLength:1,components:1};case Ku:case aM:case Al:return{byteLength:2,components:1};case i_:case r_:return{byteLength:2,components:4};case ua:case n_:case Kr:return{byteLength:4,components:1};case lM:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function cP(o,e,t,n,r,a,l){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Wt,p=new WeakMap;let g;const _=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(O,L){return m?new OffscreenCanvas(O,L):Md("canvas")}function S(O,L,ne){let xe=1;const _e=qe(O);if((_e.width>ne||_e.height>ne)&&(xe=ne/Math.max(_e.width,_e.height)),xe<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const pe=Math.floor(xe*_e.width),Ce=Math.floor(xe*_e.height);g===void 0&&(g=E(pe,Ce));const be=L?E(pe,Ce):g;return be.width=pe,be.height=Ce,be.getContext("2d").drawImage(O,0,0,pe,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+pe+"x"+Ce+")."),be}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),O;return O}function y(O){return O.generateMipmaps}function x(O){o.generateMipmap(O)}function P(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function R(O,L,ne,xe,_e=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let pe=L;if(L===o.RED&&(ne===o.FLOAT&&(pe=o.R32F),ne===o.HALF_FLOAT&&(pe=o.R16F),ne===o.UNSIGNED_BYTE&&(pe=o.R8)),L===o.RED_INTEGER&&(ne===o.UNSIGNED_BYTE&&(pe=o.R8UI),ne===o.UNSIGNED_SHORT&&(pe=o.R16UI),ne===o.UNSIGNED_INT&&(pe=o.R32UI),ne===o.BYTE&&(pe=o.R8I),ne===o.SHORT&&(pe=o.R16I),ne===o.INT&&(pe=o.R32I)),L===o.RG&&(ne===o.FLOAT&&(pe=o.RG32F),ne===o.HALF_FLOAT&&(pe=o.RG16F),ne===o.UNSIGNED_BYTE&&(pe=o.RG8)),L===o.RG_INTEGER&&(ne===o.UNSIGNED_BYTE&&(pe=o.RG8UI),ne===o.UNSIGNED_SHORT&&(pe=o.RG16UI),ne===o.UNSIGNED_INT&&(pe=o.RG32UI),ne===o.BYTE&&(pe=o.RG8I),ne===o.SHORT&&(pe=o.RG16I),ne===o.INT&&(pe=o.RG32I)),L===o.RGB_INTEGER&&(ne===o.UNSIGNED_BYTE&&(pe=o.RGB8UI),ne===o.UNSIGNED_SHORT&&(pe=o.RGB16UI),ne===o.UNSIGNED_INT&&(pe=o.RGB32UI),ne===o.BYTE&&(pe=o.RGB8I),ne===o.SHORT&&(pe=o.RGB16I),ne===o.INT&&(pe=o.RGB32I)),L===o.RGBA_INTEGER&&(ne===o.UNSIGNED_BYTE&&(pe=o.RGBA8UI),ne===o.UNSIGNED_SHORT&&(pe=o.RGBA16UI),ne===o.UNSIGNED_INT&&(pe=o.RGBA32UI),ne===o.BYTE&&(pe=o.RGBA8I),ne===o.SHORT&&(pe=o.RGBA16I),ne===o.INT&&(pe=o.RGBA32I)),L===o.RGB&&ne===o.UNSIGNED_INT_5_9_9_9_REV&&(pe=o.RGB9_E5),L===o.RGBA){const Ce=_e?Pd:Ht.getTransfer(xe);ne===o.FLOAT&&(pe=o.RGBA32F),ne===o.HALF_FLOAT&&(pe=o.RGBA16F),ne===o.UNSIGNED_BYTE&&(pe=Ce===Jt?o.SRGB8_ALPHA8:o.RGBA8),ne===o.UNSIGNED_SHORT_4_4_4_4&&(pe=o.RGBA4),ne===o.UNSIGNED_SHORT_5_5_5_1&&(pe=o.RGB5_A1)}return(pe===o.R16F||pe===o.R32F||pe===o.RG16F||pe===o.RG32F||pe===o.RGBA16F||pe===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function T(O,L){let ne;return O?L===null||L===ua||L===El?ne=o.DEPTH24_STENCIL8:L===Kr?ne=o.DEPTH32F_STENCIL8:L===Ku&&(ne=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ua||L===El?ne=o.DEPTH_COMPONENT24:L===Kr?ne=o.DEPTH_COMPONENT32F:L===Ku&&(ne=o.DEPTH_COMPONENT16),ne}function F(O,L){return y(O)===!0||O.isFramebufferTexture&&O.minFilter!==Si&&O.minFilter!==xr?Math.log2(Math.max(L.width,L.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?L.mipmaps.length:1}function U(O){const L=O.target;L.removeEventListener("dispose",U),k(L),L.isVideoTexture&&p.delete(L)}function N(O){const L=O.target;L.removeEventListener("dispose",N),A(L)}function k(O){const L=n.get(O);if(L.__webglInit===void 0)return;const ne=O.source,xe=_.get(ne);if(xe){const _e=xe[L.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&b(O),Object.keys(xe).length===0&&_.delete(ne)}n.remove(O)}function b(O){const L=n.get(O);o.deleteTexture(L.__webglTexture);const ne=O.source,xe=_.get(ne);delete xe[L.__cacheKey],l.memory.textures--}function A(O){const L=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(L.__webglFramebuffer[xe]))for(let _e=0;_e<L.__webglFramebuffer[xe].length;_e++)o.deleteFramebuffer(L.__webglFramebuffer[xe][_e]);else o.deleteFramebuffer(L.__webglFramebuffer[xe]);L.__webglDepthbuffer&&o.deleteRenderbuffer(L.__webglDepthbuffer[xe])}else{if(Array.isArray(L.__webglFramebuffer))for(let xe=0;xe<L.__webglFramebuffer.length;xe++)o.deleteFramebuffer(L.__webglFramebuffer[xe]);else o.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&o.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&o.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let xe=0;xe<L.__webglColorRenderbuffer.length;xe++)L.__webglColorRenderbuffer[xe]&&o.deleteRenderbuffer(L.__webglColorRenderbuffer[xe]);L.__webglDepthRenderbuffer&&o.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const ne=O.textures;for(let xe=0,_e=ne.length;xe<_e;xe++){const pe=n.get(ne[xe]);pe.__webglTexture&&(o.deleteTexture(pe.__webglTexture),l.memory.textures--),n.remove(ne[xe])}n.remove(O)}let H=0;function X(){H=0}function K(){const O=H;return O>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+r.maxTextures),H+=1,O}function se(O){const L=[];return L.push(O.wrapS),L.push(O.wrapT),L.push(O.wrapR||0),L.push(O.magFilter),L.push(O.minFilter),L.push(O.anisotropy),L.push(O.internalFormat),L.push(O.format),L.push(O.type),L.push(O.generateMipmaps),L.push(O.premultiplyAlpha),L.push(O.flipY),L.push(O.unpackAlignment),L.push(O.colorSpace),L.join()}function ce(O,L){const ne=n.get(O);if(O.isVideoTexture&&je(O),O.isRenderTargetTexture===!1&&O.version>0&&ne.__version!==O.version){const xe=O.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(ne,O,L);return}}t.bindTexture(o.TEXTURE_2D,ne.__webglTexture,o.TEXTURE0+L)}function ee(O,L){const ne=n.get(O);if(O.version>0&&ne.__version!==O.version){Q(ne,O,L);return}t.bindTexture(o.TEXTURE_2D_ARRAY,ne.__webglTexture,o.TEXTURE0+L)}function J(O,L){const ne=n.get(O);if(O.version>0&&ne.__version!==O.version){Q(ne,O,L);return}t.bindTexture(o.TEXTURE_3D,ne.__webglTexture,o.TEXTURE0+L)}function V(O,L){const ne=n.get(O);if(O.version>0&&ne.__version!==O.version){me(ne,O,L);return}t.bindTexture(o.TEXTURE_CUBE_MAP,ne.__webglTexture,o.TEXTURE0+L)}const le={[Km]:o.REPEAT,[Ko]:o.CLAMP_TO_EDGE,[Zm]:o.MIRRORED_REPEAT},I={[Si]:o.NEAREST,[KT]:o.NEAREST_MIPMAP_NEAREST,[Sf]:o.NEAREST_MIPMAP_LINEAR,[xr]:o.LINEAR,[Pp]:o.LINEAR_MIPMAP_NEAREST,[Zo]:o.LINEAR_MIPMAP_LINEAR},z={[tA]:o.NEVER,[aA]:o.ALWAYS,[nA]:o.LESS,[gM]:o.LEQUAL,[iA]:o.EQUAL,[oA]:o.GEQUAL,[rA]:o.GREATER,[sA]:o.NOTEQUAL};function oe(O,L){if(L.type===Kr&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===xr||L.magFilter===Pp||L.magFilter===Sf||L.magFilter===Zo||L.minFilter===xr||L.minFilter===Pp||L.minFilter===Sf||L.minFilter===Zo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,le[L.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,le[L.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,le[L.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,I[L.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,I[L.minFilter]),L.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,z[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Si||L.minFilter!==Sf&&L.minFilter!==Zo||L.type===Kr&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function Ue(O,L){let ne=!1;O.__webglInit===void 0&&(O.__webglInit=!0,L.addEventListener("dispose",U));const xe=L.source;let _e=_.get(xe);_e===void 0&&(_e={},_.set(xe,_e));const pe=se(L);if(pe!==O.__cacheKey){_e[pe]===void 0&&(_e[pe]={texture:o.createTexture(),usedTimes:0},l.memory.textures++,ne=!0),_e[pe].usedTimes++;const Ce=_e[O.__cacheKey];Ce!==void 0&&(_e[O.__cacheKey].usedTimes--,Ce.usedTimes===0&&b(L)),O.__cacheKey=pe,O.__webglTexture=_e[pe].texture}return ne}function Q(O,L,ne){let xe=o.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(xe=o.TEXTURE_2D_ARRAY),L.isData3DTexture&&(xe=o.TEXTURE_3D);const _e=Ue(O,L),pe=L.source;t.bindTexture(xe,O.__webglTexture,o.TEXTURE0+ne);const Ce=n.get(pe);if(pe.version!==Ce.__version||_e===!0){t.activeTexture(o.TEXTURE0+ne);const be=Ht.getPrimaries(Ht.workingColorSpace),Fe=L.colorSpace===to?null:Ht.getPrimaries(L.colorSpace),ut=L.colorSpace===to||be===Fe?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,L.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,L.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Ee=S(L.image,!1,r.maxTextureSize);Ee=Et(L,Ee);const Pe=a.convert(L.format,L.colorSpace),st=a.convert(L.type);let tt=R(L.internalFormat,Pe,st,L.colorSpace,L.isVideoTexture);oe(xe,L);let ke;const ft=L.mipmaps,lt=L.isVideoTexture!==!0,At=Ce.__version===void 0||_e===!0,G=pe.dataReady,De=F(L,Ee);if(L.isDepthTexture)tt=T(L.format===wl,L.type),At&&(lt?t.texStorage2D(o.TEXTURE_2D,1,tt,Ee.width,Ee.height):t.texImage2D(o.TEXTURE_2D,0,tt,Ee.width,Ee.height,0,Pe,st,null));else if(L.isDataTexture)if(ft.length>0){lt&&At&&t.texStorage2D(o.TEXTURE_2D,De,tt,ft[0].width,ft[0].height);for(let de=0,ve=ft.length;de<ve;de++)ke=ft[de],lt?G&&t.texSubImage2D(o.TEXTURE_2D,de,0,0,ke.width,ke.height,Pe,st,ke.data):t.texImage2D(o.TEXTURE_2D,de,tt,ke.width,ke.height,0,Pe,st,ke.data);L.generateMipmaps=!1}else lt?(At&&t.texStorage2D(o.TEXTURE_2D,De,tt,Ee.width,Ee.height),G&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,Ee.width,Ee.height,Pe,st,Ee.data)):t.texImage2D(o.TEXTURE_2D,0,tt,Ee.width,Ee.height,0,Pe,st,Ee.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){lt&&At&&t.texStorage3D(o.TEXTURE_2D_ARRAY,De,tt,ft[0].width,ft[0].height,Ee.depth);for(let de=0,ve=ft.length;de<ve;de++)if(ke=ft[de],L.format!==yr)if(Pe!==null)if(lt){if(G)if(L.layerUpdates.size>0){const Ie=Ey(ke.width,ke.height,L.format,L.type);for(const Oe of L.layerUpdates){const mt=ke.data.subarray(Oe*Ie/ke.data.BYTES_PER_ELEMENT,(Oe+1)*Ie/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,de,0,0,Oe,ke.width,ke.height,1,Pe,mt)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,de,0,0,0,ke.width,ke.height,Ee.depth,Pe,ke.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,de,tt,ke.width,ke.height,Ee.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?G&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,de,0,0,0,ke.width,ke.height,Ee.depth,Pe,st,ke.data):t.texImage3D(o.TEXTURE_2D_ARRAY,de,tt,ke.width,ke.height,Ee.depth,0,Pe,st,ke.data)}else{lt&&At&&t.texStorage2D(o.TEXTURE_2D,De,tt,ft[0].width,ft[0].height);for(let de=0,ve=ft.length;de<ve;de++)ke=ft[de],L.format!==yr?Pe!==null?lt?G&&t.compressedTexSubImage2D(o.TEXTURE_2D,de,0,0,ke.width,ke.height,Pe,ke.data):t.compressedTexImage2D(o.TEXTURE_2D,de,tt,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?G&&t.texSubImage2D(o.TEXTURE_2D,de,0,0,ke.width,ke.height,Pe,st,ke.data):t.texImage2D(o.TEXTURE_2D,de,tt,ke.width,ke.height,0,Pe,st,ke.data)}else if(L.isDataArrayTexture)if(lt){if(At&&t.texStorage3D(o.TEXTURE_2D_ARRAY,De,tt,Ee.width,Ee.height,Ee.depth),G)if(L.layerUpdates.size>0){const de=Ey(Ee.width,Ee.height,L.format,L.type);for(const ve of L.layerUpdates){const Ie=Ee.data.subarray(ve*de/Ee.data.BYTES_PER_ELEMENT,(ve+1)*de/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ve,Ee.width,Ee.height,1,Pe,st,Ie)}L.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Pe,st,Ee.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,tt,Ee.width,Ee.height,Ee.depth,0,Pe,st,Ee.data);else if(L.isData3DTexture)lt?(At&&t.texStorage3D(o.TEXTURE_3D,De,tt,Ee.width,Ee.height,Ee.depth),G&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Pe,st,Ee.data)):t.texImage3D(o.TEXTURE_3D,0,tt,Ee.width,Ee.height,Ee.depth,0,Pe,st,Ee.data);else if(L.isFramebufferTexture){if(At)if(lt)t.texStorage2D(o.TEXTURE_2D,De,tt,Ee.width,Ee.height);else{let de=Ee.width,ve=Ee.height;for(let Ie=0;Ie<De;Ie++)t.texImage2D(o.TEXTURE_2D,Ie,tt,de,ve,0,Pe,st,null),de>>=1,ve>>=1}}else if(ft.length>0){if(lt&&At){const de=qe(ft[0]);t.texStorage2D(o.TEXTURE_2D,De,tt,de.width,de.height)}for(let de=0,ve=ft.length;de<ve;de++)ke=ft[de],lt?G&&t.texSubImage2D(o.TEXTURE_2D,de,0,0,Pe,st,ke):t.texImage2D(o.TEXTURE_2D,de,tt,Pe,st,ke);L.generateMipmaps=!1}else if(lt){if(At){const de=qe(Ee);t.texStorage2D(o.TEXTURE_2D,De,tt,de.width,de.height)}G&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,Pe,st,Ee)}else t.texImage2D(o.TEXTURE_2D,0,tt,Pe,st,Ee);y(L)&&x(xe),Ce.__version=pe.version,L.onUpdate&&L.onUpdate(L)}O.__version=L.version}function me(O,L,ne){if(L.image.length!==6)return;const xe=Ue(O,L),_e=L.source;t.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+ne);const pe=n.get(_e);if(_e.version!==pe.__version||xe===!0){t.activeTexture(o.TEXTURE0+ne);const Ce=Ht.getPrimaries(Ht.workingColorSpace),be=L.colorSpace===to?null:Ht.getPrimaries(L.colorSpace),Fe=L.colorSpace===to||Ce===be?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,L.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,L.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const ut=L.isCompressedTexture||L.image[0].isCompressedTexture,Ee=L.image[0]&&L.image[0].isDataTexture,Pe=[];for(let ve=0;ve<6;ve++)!ut&&!Ee?Pe[ve]=S(L.image[ve],!0,r.maxCubemapSize):Pe[ve]=Ee?L.image[ve].image:L.image[ve],Pe[ve]=Et(L,Pe[ve]);const st=Pe[0],tt=a.convert(L.format,L.colorSpace),ke=a.convert(L.type),ft=R(L.internalFormat,tt,ke,L.colorSpace),lt=L.isVideoTexture!==!0,At=pe.__version===void 0||xe===!0,G=_e.dataReady;let De=F(L,st);oe(o.TEXTURE_CUBE_MAP,L);let de;if(ut){lt&&At&&t.texStorage2D(o.TEXTURE_CUBE_MAP,De,ft,st.width,st.height);for(let ve=0;ve<6;ve++){de=Pe[ve].mipmaps;for(let Ie=0;Ie<de.length;Ie++){const Oe=de[Ie];L.format!==yr?tt!==null?lt?G&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie,0,0,Oe.width,Oe.height,tt,Oe.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie,ft,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?G&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie,0,0,Oe.width,Oe.height,tt,ke,Oe.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie,ft,Oe.width,Oe.height,0,tt,ke,Oe.data)}}}else{if(de=L.mipmaps,lt&&At){de.length>0&&De++;const ve=qe(Pe[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,De,ft,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Ee){lt?G&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Pe[ve].width,Pe[ve].height,tt,ke,Pe[ve].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ft,Pe[ve].width,Pe[ve].height,0,tt,ke,Pe[ve].data);for(let Ie=0;Ie<de.length;Ie++){const mt=de[Ie].image[ve].image;lt?G&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie+1,0,0,mt.width,mt.height,tt,ke,mt.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie+1,ft,mt.width,mt.height,0,tt,ke,mt.data)}}else{lt?G&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,tt,ke,Pe[ve]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ft,tt,ke,Pe[ve]);for(let Ie=0;Ie<de.length;Ie++){const Oe=de[Ie];lt?G&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie+1,0,0,tt,ke,Oe.image[ve]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie+1,ft,tt,ke,Oe.image[ve])}}}y(L)&&x(o.TEXTURE_CUBE_MAP),pe.__version=_e.version,L.onUpdate&&L.onUpdate(L)}O.__version=L.version}function he(O,L,ne,xe,_e,pe){const Ce=a.convert(ne.format,ne.colorSpace),be=a.convert(ne.type),Fe=R(ne.internalFormat,Ce,be,ne.colorSpace),ut=n.get(L),Ee=n.get(ne);if(Ee.__renderTarget=L,!ut.__hasExternalTextures){const Pe=Math.max(1,L.width>>pe),st=Math.max(1,L.height>>pe);_e===o.TEXTURE_3D||_e===o.TEXTURE_2D_ARRAY?t.texImage3D(_e,pe,Fe,Pe,st,L.depth,0,Ce,be,null):t.texImage2D(_e,pe,Fe,Pe,st,0,Ce,be,null)}t.bindFramebuffer(o.FRAMEBUFFER,O),Z(L)?c.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,xe,_e,Ee.__webglTexture,0,Qe(L)):(_e===o.TEXTURE_2D||_e>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,xe,_e,Ee.__webglTexture,pe),t.bindFramebuffer(o.FRAMEBUFFER,null)}function ge(O,L,ne){if(o.bindRenderbuffer(o.RENDERBUFFER,O),L.depthBuffer){const xe=L.depthTexture,_e=xe&&xe.isDepthTexture?xe.type:null,pe=T(L.stencilBuffer,_e),Ce=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,be=Qe(L);Z(L)?c.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,be,pe,L.width,L.height):ne?o.renderbufferStorageMultisample(o.RENDERBUFFER,be,pe,L.width,L.height):o.renderbufferStorage(o.RENDERBUFFER,pe,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ce,o.RENDERBUFFER,O)}else{const xe=L.textures;for(let _e=0;_e<xe.length;_e++){const pe=xe[_e],Ce=a.convert(pe.format,pe.colorSpace),be=a.convert(pe.type),Fe=R(pe.internalFormat,Ce,be,pe.colorSpace),ut=Qe(L);ne&&Z(L)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ut,Fe,L.width,L.height):Z(L)?c.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ut,Fe,L.width,L.height):o.renderbufferStorage(o.RENDERBUFFER,Fe,L.width,L.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Se(O,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,O),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xe=n.get(L.depthTexture);xe.__renderTarget=L,(!xe.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),ce(L.depthTexture,0);const _e=xe.__webglTexture,pe=Qe(L);if(L.depthTexture.format===fl)Z(L)?c.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_e,0,pe):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_e,0);else if(L.depthTexture.format===wl)Z(L)?c.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_e,0,pe):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function we(O){const L=n.get(O),ne=O.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==O.depthTexture){const xe=O.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),xe){const _e=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,xe.removeEventListener("dispose",_e)};xe.addEventListener("dispose",_e),L.__depthDisposeCallback=_e}L.__boundDepthTexture=xe}if(O.depthTexture&&!L.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");Se(L.__webglFramebuffer,O)}else if(ne){L.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(o.FRAMEBUFFER,L.__webglFramebuffer[xe]),L.__webglDepthbuffer[xe]===void 0)L.__webglDepthbuffer[xe]=o.createRenderbuffer(),ge(L.__webglDepthbuffer[xe],O,!1);else{const _e=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pe=L.__webglDepthbuffer[xe];o.bindRenderbuffer(o.RENDERBUFFER,pe),o.framebufferRenderbuffer(o.FRAMEBUFFER,_e,o.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(o.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=o.createRenderbuffer(),ge(L.__webglDepthbuffer,O,!1);else{const xe=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_e=L.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,_e),o.framebufferRenderbuffer(o.FRAMEBUFFER,xe,o.RENDERBUFFER,_e)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function Ye(O,L,ne){const xe=n.get(O);L!==void 0&&he(xe.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ne!==void 0&&we(O)}function _t(O){const L=O.texture,ne=n.get(O),xe=n.get(L);O.addEventListener("dispose",N);const _e=O.textures,pe=O.isWebGLCubeRenderTarget===!0,Ce=_e.length>1;if(Ce||(xe.__webglTexture===void 0&&(xe.__webglTexture=o.createTexture()),xe.__version=L.version,l.memory.textures++),pe){ne.__webglFramebuffer=[];for(let be=0;be<6;be++)if(L.mipmaps&&L.mipmaps.length>0){ne.__webglFramebuffer[be]=[];for(let Fe=0;Fe<L.mipmaps.length;Fe++)ne.__webglFramebuffer[be][Fe]=o.createFramebuffer()}else ne.__webglFramebuffer[be]=o.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){ne.__webglFramebuffer=[];for(let be=0;be<L.mipmaps.length;be++)ne.__webglFramebuffer[be]=o.createFramebuffer()}else ne.__webglFramebuffer=o.createFramebuffer();if(Ce)for(let be=0,Fe=_e.length;be<Fe;be++){const ut=n.get(_e[be]);ut.__webglTexture===void 0&&(ut.__webglTexture=o.createTexture(),l.memory.textures++)}if(O.samples>0&&Z(O)===!1){ne.__webglMultisampledFramebuffer=o.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let be=0;be<_e.length;be++){const Fe=_e[be];ne.__webglColorRenderbuffer[be]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ne.__webglColorRenderbuffer[be]);const ut=a.convert(Fe.format,Fe.colorSpace),Ee=a.convert(Fe.type),Pe=R(Fe.internalFormat,ut,Ee,Fe.colorSpace,O.isXRRenderTarget===!0),st=Qe(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,st,Pe,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+be,o.RENDERBUFFER,ne.__webglColorRenderbuffer[be])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(ne.__webglDepthRenderbuffer=o.createRenderbuffer(),ge(ne.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pe){t.bindTexture(o.TEXTURE_CUBE_MAP,xe.__webglTexture),oe(o.TEXTURE_CUBE_MAP,L);for(let be=0;be<6;be++)if(L.mipmaps&&L.mipmaps.length>0)for(let Fe=0;Fe<L.mipmaps.length;Fe++)he(ne.__webglFramebuffer[be][Fe],O,L,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+be,Fe);else he(ne.__webglFramebuffer[be],O,L,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);y(L)&&x(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let be=0,Fe=_e.length;be<Fe;be++){const ut=_e[be],Ee=n.get(ut);t.bindTexture(o.TEXTURE_2D,Ee.__webglTexture),oe(o.TEXTURE_2D,ut),he(ne.__webglFramebuffer,O,ut,o.COLOR_ATTACHMENT0+be,o.TEXTURE_2D,0),y(ut)&&x(o.TEXTURE_2D)}t.unbindTexture()}else{let be=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(be=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(be,xe.__webglTexture),oe(be,L),L.mipmaps&&L.mipmaps.length>0)for(let Fe=0;Fe<L.mipmaps.length;Fe++)he(ne.__webglFramebuffer[Fe],O,L,o.COLOR_ATTACHMENT0,be,Fe);else he(ne.__webglFramebuffer,O,L,o.COLOR_ATTACHMENT0,be,0);y(L)&&x(be),t.unbindTexture()}O.depthBuffer&&we(O)}function rt(O){const L=O.textures;for(let ne=0,xe=L.length;ne<xe;ne++){const _e=L[ne];if(y(_e)){const pe=P(O),Ce=n.get(_e).__webglTexture;t.bindTexture(pe,Ce),x(pe),t.unbindTexture()}}}const Le=[],j=[];function Dt(O){if(O.samples>0){if(Z(O)===!1){const L=O.textures,ne=O.width,xe=O.height;let _e=o.COLOR_BUFFER_BIT;const pe=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ce=n.get(O),be=L.length>1;if(be)for(let Fe=0;Fe<L.length;Fe++)t.bindFramebuffer(o.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Fe,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,Ce.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Fe,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Fe=0;Fe<L.length;Fe++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(_e|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(_e|=o.STENCIL_BUFFER_BIT)),be){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ce.__webglColorRenderbuffer[Fe]);const ut=n.get(L[Fe]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ut,0)}o.blitFramebuffer(0,0,ne,xe,0,0,ne,xe,_e,o.NEAREST),f===!0&&(Le.length=0,j.length=0,Le.push(o.COLOR_ATTACHMENT0+Fe),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Le.push(pe),j.push(pe),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,j)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),be)for(let Fe=0;Fe<L.length;Fe++){t.bindFramebuffer(o.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Fe,o.RENDERBUFFER,Ce.__webglColorRenderbuffer[Fe]);const ut=n.get(L[Fe]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,Ce.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Fe,o.TEXTURE_2D,ut,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&f){const L=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[L])}}}function Qe(O){return Math.min(r.maxSamples,O.samples)}function Z(O){const L=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function je(O){const L=l.render.frame;p.get(O)!==L&&(p.set(O,L),O.update())}function Et(O,L){const ne=O.colorSpace,xe=O.format,_e=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ne!==Cl&&ne!==to&&(Ht.getTransfer(ne)===Jt?(xe!==yr||_e!==Jr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),L}function qe(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(h.width=O.naturalWidth||O.width,h.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(h.width=O.displayWidth,h.height=O.displayHeight):(h.width=O.width,h.height=O.height),h}this.allocateTextureUnit=K,this.resetTextureUnits=X,this.setTexture2D=ce,this.setTexture2DArray=ee,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=Ye,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Z}function fP(o,e){function t(n,r=to){let a;const l=Ht.getTransfer(r);if(n===Jr)return o.UNSIGNED_BYTE;if(n===i_)return o.UNSIGNED_SHORT_4_4_4_4;if(n===r_)return o.UNSIGNED_SHORT_5_5_5_1;if(n===lM)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===oM)return o.BYTE;if(n===aM)return o.SHORT;if(n===Ku)return o.UNSIGNED_SHORT;if(n===n_)return o.INT;if(n===ua)return o.UNSIGNED_INT;if(n===Kr)return o.FLOAT;if(n===Al)return o.HALF_FLOAT;if(n===uM)return o.ALPHA;if(n===cM)return o.RGB;if(n===yr)return o.RGBA;if(n===fM)return o.LUMINANCE;if(n===dM)return o.LUMINANCE_ALPHA;if(n===fl)return o.DEPTH_COMPONENT;if(n===wl)return o.DEPTH_STENCIL;if(n===hM)return o.RED;if(n===s_)return o.RED_INTEGER;if(n===pM)return o.RG;if(n===o_)return o.RG_INTEGER;if(n===a_)return o.RGBA_INTEGER;if(n===nd||n===id||n===rd||n===sd)if(l===Jt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===nd)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===id)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===nd)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===id)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rd)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sd)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qm||n===Jm||n===eg||n===tg)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Qm)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jm)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eg)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tg)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ng||n===ig||n===rg)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ng||n===ig)return l===Jt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===rg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sg||n===og||n===ag||n===lg||n===ug||n===cg||n===fg||n===dg||n===hg||n===pg||n===mg||n===gg||n===_g||n===vg)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===sg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===og)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ag)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ug)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_g)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vg)return l===Jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===od||n===xg||n===yg)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===od)return l===Jt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xg)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yg)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mM||n===Sg||n===Mg||n===Eg)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===od)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Sg)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mg)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eg)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===El?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:t}}class dP extends Fr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Vf extends zi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hP={type:"move"};class sm{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vf,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vf,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ue,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ue),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vf,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ue,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ue),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,l=null;const c=this._targetRay,f=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){l=!0;for(const S of e.hand.values()){const y=t.getJointPose(S,n),x=this._getHandJoint(h,S);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}const p=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],_=p.position.distanceTo(g.position),m=.02,E=.005;h.inputState.pinching&&_>m+E?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&_<=m-E&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(f.matrix.fromArray(a.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,a.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(a.linearVelocity)):f.hasLinearVelocity=!1,a.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(a.angularVelocity)):f.hasAngularVelocity=!1));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(hP)))}return c!==null&&(c.visible=r!==null),f!==null&&(f.visible=a!==null),h!==null&&(h.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Vf;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const pP=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mP=`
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

}`;class gP{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Mi,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new es({vertexShader:pP,fragmentShader:mP,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Sr(new Nd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _P extends Rl{constructor(e,t){super();const n=this;let r=null,a=1,l=null,c="local-floor",f=1,h=null,p=null,g=null,_=null,m=null,E=null;const S=new gP,y=t.getContextAttributes();let x=null,P=null;const R=[],T=[],F=new Wt;let U=null;const N=new Fr;N.viewport=new wn;const k=new Fr;k.viewport=new wn;const b=[N,k],A=new dP;let H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let me=R[Q];return me===void 0&&(me=new sm,R[Q]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Q){let me=R[Q];return me===void 0&&(me=new sm,R[Q]=me),me.getGripSpace()},this.getHand=function(Q){let me=R[Q];return me===void 0&&(me=new sm,R[Q]=me),me.getHandSpace()};function K(Q){const me=T.indexOf(Q.inputSource);if(me===-1)return;const he=R[me];he!==void 0&&(he.update(Q.inputSource,Q.frame,h||l),he.dispatchEvent({type:Q.type,data:Q.inputSource}))}function se(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",se),r.removeEventListener("inputsourceschange",ce);for(let Q=0;Q<R.length;Q++){const me=T[Q];me!==null&&(T[Q]=null,R[Q].disconnect(me))}H=null,X=null,S.reset(),e.setRenderTarget(x),m=null,_=null,g=null,r=null,P=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){c=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||l},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return _!==null?_:m},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",se),r.addEventListener("inputsourceschange",ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(F),r.renderState.layers===void 0){const me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),P=new yo(m.framebufferWidth,m.framebufferHeight,{format:yr,type:Jr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let me=null,he=null,ge=null;y.depth&&(ge=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=y.stencil?wl:fl,he=y.stencil?El:ua);const Se={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:a};g=new XRWebGLBinding(r,t),_=g.createProjectionLayer(Se),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),P=new yo(_.textureWidth,_.textureHeight,{format:yr,type:Jr,depthTexture:new LM(_.textureWidth,_.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(f),h=null,l=await r.requestReferenceSpace(c),Ue.setContext(r),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ce(Q){for(let me=0;me<Q.removed.length;me++){const he=Q.removed[me],ge=T.indexOf(he);ge>=0&&(T[ge]=null,R[ge].disconnect(he))}for(let me=0;me<Q.added.length;me++){const he=Q.added[me];let ge=T.indexOf(he);if(ge===-1){for(let we=0;we<R.length;we++)if(we>=T.length){T.push(he),ge=we;break}else if(T[we]===null){T[we]=he,ge=we;break}if(ge===-1)break}const Se=R[ge];Se&&Se.connect(he)}}const ee=new ue,J=new ue;function V(Q,me,he){ee.setFromMatrixPosition(me.matrixWorld),J.setFromMatrixPosition(he.matrixWorld);const ge=ee.distanceTo(J),Se=me.projectionMatrix.elements,we=he.projectionMatrix.elements,Ye=Se[14]/(Se[10]-1),_t=Se[14]/(Se[10]+1),rt=(Se[9]+1)/Se[5],Le=(Se[9]-1)/Se[5],j=(Se[8]-1)/Se[0],Dt=(we[8]+1)/we[0],Qe=Ye*j,Z=Ye*Dt,je=ge/(-j+Dt),Et=je*-j;if(me.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Et),Q.translateZ(je),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Se[10]===-1)Q.projectionMatrix.copy(me.projectionMatrix),Q.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const qe=Ye+je,O=_t+je,L=Qe-Et,ne=Z+(ge-Et),xe=rt*_t/O*qe,_e=Le*_t/O*qe;Q.projectionMatrix.makePerspective(L,ne,xe,_e,qe,O),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function le(Q,me){me===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(me.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let me=Q.near,he=Q.far;S.texture!==null&&(S.depthNear>0&&(me=S.depthNear),S.depthFar>0&&(he=S.depthFar)),A.near=k.near=N.near=me,A.far=k.far=N.far=he,(H!==A.near||X!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),H=A.near,X=A.far),N.layers.mask=Q.layers.mask|2,k.layers.mask=Q.layers.mask|4,A.layers.mask=N.layers.mask|k.layers.mask;const ge=Q.parent,Se=A.cameras;le(A,ge);for(let we=0;we<Se.length;we++)le(Se[we],ge);Se.length===2?V(A,N,k):A.projectionMatrix.copy(N.projectionMatrix),I(Q,A,ge)};function I(Q,me,he){he===null?Q.matrix.copy(me.matrixWorld):(Q.matrix.copy(he.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(me.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(me.projectionMatrix),Q.projectionMatrixInverse.copy(me.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=wg*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(_===null&&m===null))return f},this.setFoveation=function(Q){f=Q,_!==null&&(_.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(A)};let z=null;function oe(Q,me){if(p=me.getViewerPose(h||l),E=me,p!==null){const he=p.views;m!==null&&(e.setRenderTargetFramebuffer(P,m.framebuffer),e.setRenderTarget(P));let ge=!1;he.length!==A.cameras.length&&(A.cameras.length=0,ge=!0);for(let we=0;we<he.length;we++){const Ye=he[we];let _t=null;if(m!==null)_t=m.getViewport(Ye);else{const Le=g.getViewSubImage(_,Ye);_t=Le.viewport,we===0&&(e.setRenderTargetTextures(P,Le.colorTexture,_.ignoreDepthValues?void 0:Le.depthStencilTexture),e.setRenderTarget(P))}let rt=b[we];rt===void 0&&(rt=new Fr,rt.layers.enable(we),rt.viewport=new wn,b[we]=rt),rt.matrix.fromArray(Ye.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Ye.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(_t.x,_t.y,_t.width,_t.height),we===0&&(A.matrix.copy(rt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ge===!0&&A.cameras.push(rt)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")){const we=g.getDepthInformation(he[0]);we&&we.isValid&&we.texture&&S.init(e,we,r.renderState)}}for(let he=0;he<R.length;he++){const ge=T[he],Se=R[he];ge!==null&&Se!==void 0&&Se.update(ge,me,h||l)}z&&z(Q,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),E=null}const Ue=new PM;Ue.setAnimationLoop(oe),this.setAnimationLoop=function(Q){z=Q},this.dispose=function(){}}}const Ho=new Cs,vP=new xn;function xP(o,e){function t(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function n(y,x){x.color.getRGB(y.fogColor.value,AM(o)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function r(y,x,P,R,T){x.isMeshBasicMaterial||x.isMeshLambertMaterial?a(y,x):x.isMeshToonMaterial?(a(y,x),g(y,x)):x.isMeshPhongMaterial?(a(y,x),p(y,x)):x.isMeshStandardMaterial?(a(y,x),_(y,x),x.isMeshPhysicalMaterial&&m(y,x,T)):x.isMeshMatcapMaterial?(a(y,x),E(y,x)):x.isMeshDepthMaterial?a(y,x):x.isMeshDistanceMaterial?(a(y,x),S(y,x)):x.isMeshNormalMaterial?a(y,x):x.isLineBasicMaterial?(l(y,x),x.isLineDashedMaterial&&c(y,x)):x.isPointsMaterial?f(y,x,P,R):x.isSpriteMaterial?h(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function a(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,t(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,t(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===ki&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,t(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===ki&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,t(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,t(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);const P=e.get(x),R=P.envMap,T=P.envMapRotation;R&&(y.envMap.value=R,Ho.copy(T),Ho.x*=-1,Ho.y*=-1,Ho.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ho.y*=-1,Ho.z*=-1),y.envMapRotation.value.setFromMatrix4(vP.makeRotationFromEuler(Ho)),y.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,y.aoMapTransform))}function l(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,t(x.map,y.mapTransform))}function c(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function f(y,x,P,R){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*P,y.scale.value=R*.5,x.map&&(y.map.value=x.map,t(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function h(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,t(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function p(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function g(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function _(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function m(y,x,P){y.ior.value=x.ior,x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ki&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,x){x.matcap&&(y.matcap.value=x.matcap)}function S(y,x){const P=e.get(x).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function yP(o,e,t,n){let r={},a={},l=[];const c=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function f(P,R){const T=R.program;n.uniformBlockBinding(P,T)}function h(P,R){let T=r[P.id];T===void 0&&(E(P),T=p(P),r[P.id]=T,P.addEventListener("dispose",y));const F=R.program;n.updateUBOMapping(P,F);const U=e.render.frame;a[P.id]!==U&&(_(P),a[P.id]=U)}function p(P){const R=g();P.__bindingPointIndex=R;const T=o.createBuffer(),F=P.__size,U=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,T),o.bufferData(o.UNIFORM_BUFFER,F,U),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,R,T),T}function g(){for(let P=0;P<c;P++)if(l.indexOf(P)===-1)return l.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(P){const R=r[P.id],T=P.uniforms,F=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,R);for(let U=0,N=T.length;U<N;U++){const k=Array.isArray(T[U])?T[U]:[T[U]];for(let b=0,A=k.length;b<A;b++){const H=k[b];if(m(H,U,b,F)===!0){const X=H.__offset,K=Array.isArray(H.value)?H.value:[H.value];let se=0;for(let ce=0;ce<K.length;ce++){const ee=K[ce],J=S(ee);typeof ee=="number"||typeof ee=="boolean"?(H.__data[0]=ee,o.bufferSubData(o.UNIFORM_BUFFER,X+se,H.__data)):ee.isMatrix3?(H.__data[0]=ee.elements[0],H.__data[1]=ee.elements[1],H.__data[2]=ee.elements[2],H.__data[3]=0,H.__data[4]=ee.elements[3],H.__data[5]=ee.elements[4],H.__data[6]=ee.elements[5],H.__data[7]=0,H.__data[8]=ee.elements[6],H.__data[9]=ee.elements[7],H.__data[10]=ee.elements[8],H.__data[11]=0):(ee.toArray(H.__data,se),se+=J.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,X,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function m(P,R,T,F){const U=P.value,N=R+"_"+T;if(F[N]===void 0)return typeof U=="number"||typeof U=="boolean"?F[N]=U:F[N]=U.clone(),!0;{const k=F[N];if(typeof U=="number"||typeof U=="boolean"){if(k!==U)return F[N]=U,!0}else if(k.equals(U)===!1)return k.copy(U),!0}return!1}function E(P){const R=P.uniforms;let T=0;const F=16;for(let N=0,k=R.length;N<k;N++){const b=Array.isArray(R[N])?R[N]:[R[N]];for(let A=0,H=b.length;A<H;A++){const X=b[A],K=Array.isArray(X.value)?X.value:[X.value];for(let se=0,ce=K.length;se<ce;se++){const ee=K[se],J=S(ee),V=T%F,le=V%J.boundary,I=V+le;T+=le,I!==0&&F-I<J.storage&&(T+=F-I),X.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=T,T+=J.storage}}}const U=T%F;return U>0&&(T+=F-U),P.__size=T,P.__cache={},this}function S(P){const R={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(R.boundary=4,R.storage=4):P.isVector2?(R.boundary=8,R.storage=8):P.isVector3||P.isColor?(R.boundary=16,R.storage=12):P.isVector4?(R.boundary=16,R.storage=16):P.isMatrix3?(R.boundary=48,R.storage=48):P.isMatrix4?(R.boundary=64,R.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),R}function y(P){const R=P.target;R.removeEventListener("dispose",y);const T=l.indexOf(R.__bindingPointIndex);l.splice(T,1),o.deleteBuffer(r[R.id]),delete r[R.id],delete a[R.id]}function x(){for(const P in r)o.deleteBuffer(r[P]);l=[],r={},a={}}return{bind:f,update:h,dispose:x}}class SP{constructor(e={}){const{canvas:t=uA(),context:n=null,depth:r=!0,stencil:a=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=l;const E=new Uint32Array(4),S=new Int32Array(4);let y=null,x=null;const P=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pr,this.toneMapping=ho,this.toneMappingExposure=1;const T=this;let F=!1,U=0,N=0,k=null,b=-1,A=null;const H=new wn,X=new wn;let K=null;const se=new Zt(0);let ce=0,ee=t.width,J=t.height,V=1,le=null,I=null;const z=new wn(0,0,ee,J),oe=new wn(0,0,ee,J);let Ue=!1;const Q=new bM;let me=!1,he=!1;const ge=new xn,Se=new xn,we=new ue,Ye=new wn,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function Le(){return k===null?V:1}let j=n;function Dt(D,Y){return t.getContext(D,Y)}try{const D={alpha:!0,depth:r,stencil:a,antialias:c,premultipliedAlpha:f,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${t_}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),j===null){const Y="webgl2";if(j=Dt(Y,D),j===null)throw Dt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Qe,Z,je,Et,qe,O,L,ne,xe,_e,pe,Ce,be,Fe,ut,Ee,Pe,st,tt,ke,ft,lt,At,G;function De(){Qe=new A2(j),Qe.init(),lt=new fP(j,Qe),Z=new y2(j,Qe,e,lt),je=new lP(j,Qe),Z.reverseDepthBuffer&&_&&je.buffers.depth.setReversed(!0),Et=new b2(j),qe=new Yb,O=new cP(j,Qe,je,qe,Z,lt,Et),L=new M2(T),ne=new T2(T),xe=new FA(j),At=new v2(j,xe),_e=new C2(j,xe,Et,At),pe=new N2(j,_e,xe,Et),tt=new P2(j,Z,O),Ee=new S2(qe),Ce=new Xb(T,L,ne,Qe,Z,At,Ee),be=new xP(T,qe),Fe=new $b,ut=new tP(Qe),st=new _2(T,L,ne,je,pe,m,f),Pe=new oP(T,pe,Z),G=new yP(j,Et,Z,je),ke=new x2(j,Qe,Et),ft=new R2(j,Qe,Et),Et.programs=Ce.programs,T.capabilities=Z,T.extensions=Qe,T.properties=qe,T.renderLists=Fe,T.shadowMap=Pe,T.state=je,T.info=Et}De();const de=new _P(T,j);this.xr=de,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const D=Qe.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Qe.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(D){D!==void 0&&(V=D,this.setSize(ee,J,!1))},this.getSize=function(D){return D.set(ee,J)},this.setSize=function(D,Y,ie=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=D,J=Y,t.width=Math.floor(D*V),t.height=Math.floor(Y*V),ie===!0&&(t.style.width=D+"px",t.style.height=Y+"px"),this.setViewport(0,0,D,Y)},this.getDrawingBufferSize=function(D){return D.set(ee*V,J*V).floor()},this.setDrawingBufferSize=function(D,Y,ie){ee=D,J=Y,V=ie,t.width=Math.floor(D*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,D,Y)},this.getCurrentViewport=function(D){return D.copy(H)},this.getViewport=function(D){return D.copy(z)},this.setViewport=function(D,Y,ie,re){D.isVector4?z.set(D.x,D.y,D.z,D.w):z.set(D,Y,ie,re),je.viewport(H.copy(z).multiplyScalar(V).round())},this.getScissor=function(D){return D.copy(oe)},this.setScissor=function(D,Y,ie,re){D.isVector4?oe.set(D.x,D.y,D.z,D.w):oe.set(D,Y,ie,re),je.scissor(X.copy(oe).multiplyScalar(V).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(D){je.setScissorTest(Ue=D)},this.setOpaqueSort=function(D){le=D},this.setTransparentSort=function(D){I=D},this.getClearColor=function(D){return D.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor.apply(st,arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha.apply(st,arguments)},this.clear=function(D=!0,Y=!0,ie=!0){let re=0;if(D){let $=!1;if(k!==null){const Re=k.texture.format;$=Re===a_||Re===o_||Re===s_}if($){const Re=k.texture.type,ye=Re===Jr||Re===ua||Re===Ku||Re===El||Re===i_||Re===r_,Be=st.getClearColor(),Ge=st.getClearAlpha(),gt=Be.r,vt=Be.g,$e=Be.b;ye?(E[0]=gt,E[1]=vt,E[2]=$e,E[3]=Ge,j.clearBufferuiv(j.COLOR,0,E)):(S[0]=gt,S[1]=vt,S[2]=$e,S[3]=Ge,j.clearBufferiv(j.COLOR,0,S))}else re|=j.COLOR_BUFFER_BIT}Y&&(re|=j.DEPTH_BUFFER_BIT),ie&&(re|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),Fe.dispose(),ut.dispose(),qe.dispose(),L.dispose(),ne.dispose(),pe.dispose(),At.dispose(),G.dispose(),Ce.dispose(),de.dispose(),de.removeEventListener("sessionstart",ze),de.removeEventListener("sessionend",dt),nt.stop()};function ve(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const D=Et.autoReset,Y=Pe.enabled,ie=Pe.autoUpdate,re=Pe.needsUpdate,$=Pe.type;De(),Et.autoReset=D,Pe.enabled=Y,Pe.autoUpdate=ie,Pe.needsUpdate=re,Pe.type=$}function Oe(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function mt(D){const Y=D.target;Y.removeEventListener("dispose",mt),Ot(Y)}function Ot(D){on(D),qe.remove(D)}function on(D){const Y=qe.get(D).programs;Y!==void 0&&(Y.forEach(function(ie){Ce.releaseProgram(ie)}),D.isShaderMaterial&&Ce.releaseShaderCache(D))}this.renderBufferDirect=function(D,Y,ie,re,$,Re){Y===null&&(Y=_t);const ye=$.isMesh&&$.matrixWorld.determinant()<0,Be=Zn(D,Y,ie,re,$);je.setMaterial(re,ye);let Ge=ie.index,gt=1;if(re.wireframe===!0){if(Ge=_e.getWireframeAttribute(ie),Ge===void 0)return;gt=2}const vt=ie.drawRange,$e=ie.attributes.position;let St=vt.start*gt,Ft=(vt.start+vt.count)*gt;Re!==null&&(St=Math.max(St,Re.start*gt),Ft=Math.min(Ft,(Re.start+Re.count)*gt)),Ge!==null?(St=Math.max(St,0),Ft=Math.min(Ft,Ge.count)):$e!=null&&(St=Math.max(St,0),Ft=Math.min(Ft,$e.count));const Ct=Ft-St;if(Ct<0||Ct===1/0)return;At.setup($,re,Be,ie,Ge);let an,Tt=ke;if(Ge!==null&&(an=xe.get(Ge),Tt=ft,Tt.setIndex(an)),$.isMesh)re.wireframe===!0?(je.setLineWidth(re.wireframeLinewidth*Le()),Tt.setMode(j.LINES)):Tt.setMode(j.TRIANGLES);else if($.isLine){let at=re.linewidth;at===void 0&&(at=1),je.setLineWidth(at*Le()),$.isLineSegments?Tt.setMode(j.LINES):$.isLineLoop?Tt.setMode(j.LINE_LOOP):Tt.setMode(j.LINE_STRIP)}else $.isPoints?Tt.setMode(j.POINTS):$.isSprite&&Tt.setMode(j.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Tt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))Tt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const at=$._multiDrawStarts,wr=$._multiDrawCounts,Vt=$._multiDrawCount,Qn=Ge?xe.get(Ge).bytesPerElement:1,Tr=qe.get(re).currentProgram.getUniforms();for(let Pn=0;Pn<Vt;Pn++)Tr.setValue(j,"_gl_DrawID",Pn),Tt.render(at[Pn]/Qn,wr[Pn])}else if($.isInstancedMesh)Tt.renderInstances(St,Ct,$.count);else if(ie.isInstancedBufferGeometry){const at=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,wr=Math.min(ie.instanceCount,at);Tt.renderInstances(St,Ct,wr)}else Tt.render(St,Ct)};function He(D,Y,ie){D.transparent===!0&&D.side===xs&&D.forceSinglePass===!1?(D.side=ki,D.needsUpdate=!0,Yt(D,Y,ie),D.side=xo,D.needsUpdate=!0,Yt(D,Y,ie),D.side=xs):Yt(D,Y,ie)}this.compile=function(D,Y,ie=null){ie===null&&(ie=D),x=ut.get(ie),x.init(Y),R.push(x),ie.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),D!==ie&&D.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),x.setupLights();const re=new Set;return D.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Re=$.material;if(Re)if(Array.isArray(Re))for(let ye=0;ye<Re.length;ye++){const Be=Re[ye];He(Be,ie,$),re.add(Be)}else He(Re,ie,$),re.add(Re)}),R.pop(),x=null,re},this.compileAsync=function(D,Y,ie=null){const re=this.compile(D,Y,ie);return new Promise($=>{function Re(){if(re.forEach(function(ye){qe.get(ye).currentProgram.isReady()&&re.delete(ye)}),re.size===0){$(D);return}setTimeout(Re,10)}Qe.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Je=null;function xt(D){Je&&Je(D)}function ze(){nt.stop()}function dt(){nt.start()}const nt=new PM;nt.setAnimationLoop(xt),typeof self<"u"&&nt.setContext(self),this.setAnimationLoop=function(D){Je=D,de.setAnimationLoop(D),D===null?nt.stop():nt.start()},de.addEventListener("sessionstart",ze),de.addEventListener("sessionend",dt),this.render=function(D,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(Y),Y=de.getCamera()),D.isScene===!0&&D.onBeforeRender(T,D,Y,k),x=ut.get(D,R.length),x.init(Y),R.push(x),Se.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Q.setFromProjectionMatrix(Se),he=this.localClippingEnabled,me=Ee.init(this.clippingPlanes,he),y=Fe.get(D,P.length),y.init(),P.push(y),de.enabled===!0&&de.isPresenting===!0){const Re=T.xr.getDepthSensingMesh();Re!==null&&ct(Re,Y,-1/0,T.sortObjects)}ct(D,Y,0,T.sortObjects),y.finish(),T.sortObjects===!0&&y.sort(le,I),rt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,rt&&st.addToRenderList(y,D),this.info.render.frame++,me===!0&&Ee.beginShadows();const ie=x.state.shadowsArray;Pe.render(ie,D,Y),me===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=y.opaque,$=y.transmissive;if(x.setupLights(),Y.isArrayCamera){const Re=Y.cameras;if($.length>0)for(let ye=0,Be=Re.length;ye<Be;ye++){const Ge=Re[ye];wt(re,$,D,Ge)}rt&&st.render(D);for(let ye=0,Be=Re.length;ye<Be;ye++){const Ge=Re[ye];rn(y,D,Ge,Ge.viewport)}}else $.length>0&&wt(re,$,D,Y),rt&&st.render(D),rn(y,D,Y);k!==null&&(O.updateMultisampleRenderTarget(k),O.updateRenderTargetMipmap(k)),D.isScene===!0&&D.onAfterRender(T,D,Y),At.resetDefaultState(),b=-1,A=null,R.pop(),R.length>0?(x=R[R.length-1],me===!0&&Ee.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,P.pop(),P.length>0?y=P[P.length-1]:y=null};function ct(D,Y,ie,re){if(D.visible===!1)return;if(D.layers.test(Y.layers)){if(D.isGroup)ie=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Y);else if(D.isLight)x.pushLight(D),D.castShadow&&x.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Q.intersectsSprite(D)){re&&Ye.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Se);const ye=pe.update(D),Be=D.material;Be.visible&&y.push(D,ye,Be,ie,Ye.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Q.intersectsObject(D))){const ye=pe.update(D),Be=D.material;if(re&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ye.copy(D.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Ye.copy(ye.boundingSphere.center)),Ye.applyMatrix4(D.matrixWorld).applyMatrix4(Se)),Array.isArray(Be)){const Ge=ye.groups;for(let gt=0,vt=Ge.length;gt<vt;gt++){const $e=Ge[gt],St=Be[$e.materialIndex];St&&St.visible&&y.push(D,ye,St,ie,Ye.z,$e)}}else Be.visible&&y.push(D,ye,Be,ie,Ye.z,null)}}const Re=D.children;for(let ye=0,Be=Re.length;ye<Be;ye++)ct(Re[ye],Y,ie,re)}function rn(D,Y,ie,re){const $=D.opaque,Re=D.transmissive,ye=D.transparent;x.setupLightsView(ie),me===!0&&Ee.setGlobalState(T.clippingPlanes,ie),re&&je.viewport(H.copy(re)),$.length>0&&jt($,Y,ie),Re.length>0&&jt(Re,Y,ie),ye.length>0&&jt(ye,Y,ie),je.buffers.depth.setTest(!0),je.buffers.depth.setMask(!0),je.buffers.color.setMask(!0),je.setPolygonOffset(!1)}function wt(D,Y,ie,re){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[re.id]===void 0&&(x.state.transmissionRenderTarget[re.id]=new yo(1,1,{generateMipmaps:!0,type:Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float")?Al:Jr,minFilter:Zo,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace}));const Re=x.state.transmissionRenderTarget[re.id],ye=re.viewport||H;Re.setSize(ye.z,ye.w);const Be=T.getRenderTarget();T.setRenderTarget(Re),T.getClearColor(se),ce=T.getClearAlpha(),ce<1&&T.setClearColor(16777215,.5),T.clear(),rt&&st.render(ie);const Ge=T.toneMapping;T.toneMapping=ho;const gt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),x.setupLightsView(re),me===!0&&Ee.setGlobalState(T.clippingPlanes,re),jt(D,ie,re),O.updateMultisampleRenderTarget(Re),O.updateRenderTargetMipmap(Re),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let $e=0,St=Y.length;$e<St;$e++){const Ft=Y[$e],Ct=Ft.object,an=Ft.geometry,Tt=Ft.material,at=Ft.group;if(Tt.side===xs&&Ct.layers.test(re.layers)){const wr=Tt.side;Tt.side=ki,Tt.needsUpdate=!0,yn(Ct,ie,re,an,Tt,at),Tt.side=wr,Tt.needsUpdate=!0,vt=!0}}vt===!0&&(O.updateMultisampleRenderTarget(Re),O.updateRenderTargetMipmap(Re))}T.setRenderTarget(Be),T.setClearColor(se,ce),gt!==void 0&&(re.viewport=gt),T.toneMapping=Ge}function jt(D,Y,ie){const re=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,Re=D.length;$<Re;$++){const ye=D[$],Be=ye.object,Ge=ye.geometry,gt=re===null?ye.material:re,vt=ye.group;Be.layers.test(ie.layers)&&yn(Be,Y,ie,Ge,gt,vt)}}function yn(D,Y,ie,re,$,Re){D.onBeforeRender(T,Y,ie,re,$,Re),D.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),$.onBeforeRender(T,Y,ie,re,D,Re),$.transparent===!0&&$.side===xs&&$.forceSinglePass===!1?($.side=ki,$.needsUpdate=!0,T.renderBufferDirect(ie,Y,re,$,D,Re),$.side=xo,$.needsUpdate=!0,T.renderBufferDirect(ie,Y,re,$,D,Re),$.side=xs):T.renderBufferDirect(ie,Y,re,$,D,Re),D.onAfterRender(T,Y,ie,re,$,Re)}function Yt(D,Y,ie){Y.isScene!==!0&&(Y=_t);const re=qe.get(D),$=x.state.lights,Re=x.state.shadowsArray,ye=$.state.version,Be=Ce.getParameters(D,$.state,Re,Y,ie),Ge=Ce.getProgramCacheKey(Be);let gt=re.programs;re.environment=D.isMeshStandardMaterial?Y.environment:null,re.fog=Y.fog,re.envMap=(D.isMeshStandardMaterial?ne:L).get(D.envMap||re.environment),re.envMapRotation=re.environment!==null&&D.envMap===null?Y.environmentRotation:D.envMapRotation,gt===void 0&&(D.addEventListener("dispose",mt),gt=new Map,re.programs=gt);let vt=gt.get(Ge);if(vt!==void 0){if(re.currentProgram===vt&&re.lightsStateVersion===ye)return It(D,Be),vt}else Be.uniforms=Ce.getUniforms(D),D.onBeforeCompile(Be,T),vt=Ce.acquireProgram(Be,Ge),gt.set(Ge,vt),re.uniforms=Be.uniforms;const $e=re.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&($e.clippingPlanes=Ee.uniform),It(D,Be),re.needsLights=Xn(D),re.lightsStateVersion=ye,re.needsLights&&($e.ambientLightColor.value=$.state.ambient,$e.lightProbe.value=$.state.probe,$e.directionalLights.value=$.state.directional,$e.directionalLightShadows.value=$.state.directionalShadow,$e.spotLights.value=$.state.spot,$e.spotLightShadows.value=$.state.spotShadow,$e.rectAreaLights.value=$.state.rectArea,$e.ltc_1.value=$.state.rectAreaLTC1,$e.ltc_2.value=$.state.rectAreaLTC2,$e.pointLights.value=$.state.point,$e.pointLightShadows.value=$.state.pointShadow,$e.hemisphereLights.value=$.state.hemi,$e.directionalShadowMap.value=$.state.directionalShadowMap,$e.directionalShadowMatrix.value=$.state.directionalShadowMatrix,$e.spotShadowMap.value=$.state.spotShadowMap,$e.spotLightMatrix.value=$.state.spotLightMatrix,$e.spotLightMap.value=$.state.spotLightMap,$e.pointShadowMap.value=$.state.pointShadowMap,$e.pointShadowMatrix.value=$.state.pointShadowMatrix),re.currentProgram=vt,re.uniformsList=null,vt}function qt(D){if(D.uniformsList===null){const Y=D.currentProgram.getUniforms();D.uniformsList=ad.seqWithValue(Y.seq,D.uniforms)}return D.uniformsList}function It(D,Y){const ie=qe.get(D);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function Zn(D,Y,ie,re,$){Y.isScene!==!0&&(Y=_t),O.resetTextureUnits();const Re=Y.fog,ye=re.isMeshStandardMaterial?Y.environment:null,Be=k===null?T.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Cl,Ge=(re.isMeshStandardMaterial?ne:L).get(re.envMap||ye),gt=re.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,vt=!!ie.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),$e=!!ie.morphAttributes.position,St=!!ie.morphAttributes.normal,Ft=!!ie.morphAttributes.color;let Ct=ho;re.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ct=T.toneMapping);const an=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Tt=an!==void 0?an.length:0,at=qe.get(re),wr=x.state.lights;if(me===!0&&(he===!0||D!==A)){const fi=D===A&&re.id===b;Ee.setState(re,D,fi)}let Vt=!1;re.version===at.__version?(at.needsLights&&at.lightsStateVersion!==wr.state.version||at.outputColorSpace!==Be||$.isBatchedMesh&&at.batching===!1||!$.isBatchedMesh&&at.batching===!0||$.isBatchedMesh&&at.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&at.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&at.instancing===!1||!$.isInstancedMesh&&at.instancing===!0||$.isSkinnedMesh&&at.skinning===!1||!$.isSkinnedMesh&&at.skinning===!0||$.isInstancedMesh&&at.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&at.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&at.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&at.instancingMorph===!1&&$.morphTexture!==null||at.envMap!==Ge||re.fog===!0&&at.fog!==Re||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==Ee.numPlanes||at.numIntersection!==Ee.numIntersection)||at.vertexAlphas!==gt||at.vertexTangents!==vt||at.morphTargets!==$e||at.morphNormals!==St||at.morphColors!==Ft||at.toneMapping!==Ct||at.morphTargetsCount!==Tt)&&(Vt=!0):(Vt=!0,at.__version=re.version);let Qn=at.currentProgram;Vt===!0&&(Qn=Yt(re,Y,$));let Tr=!1,Pn=!1,zr=!1;const tn=Qn.getUniforms(),ir=at.uniforms;if(je.useProgram(Qn.program)&&(Tr=!0,Pn=!0,zr=!0),re.id!==b&&(b=re.id,Pn=!0),Tr||A!==D){je.buffers.depth.getReversed()?(ge.copy(D.projectionMatrix),fA(ge),dA(ge),tn.setValue(j,"projectionMatrix",ge)):tn.setValue(j,"projectionMatrix",D.projectionMatrix),tn.setValue(j,"viewMatrix",D.matrixWorldInverse);const rr=tn.map.cameraPosition;rr!==void 0&&rr.setValue(j,we.setFromMatrixPosition(D.matrixWorld)),Z.logarithmicDepthBuffer&&tn.setValue(j,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&tn.setValue(j,"isOrthographic",D.isOrthographicCamera===!0),A!==D&&(A=D,Pn=!0,zr=!0)}if($.isSkinnedMesh){tn.setOptional(j,$,"bindMatrix"),tn.setOptional(j,$,"bindMatrixInverse");const fi=$.skeleton;fi&&(fi.boneTexture===null&&fi.computeBoneTexture(),tn.setValue(j,"boneTexture",fi.boneTexture,O))}$.isBatchedMesh&&(tn.setOptional(j,$,"batchingTexture"),tn.setValue(j,"batchingTexture",$._matricesTexture,O),tn.setOptional(j,$,"batchingIdTexture"),tn.setValue(j,"batchingIdTexture",$._indirectTexture,O),tn.setOptional(j,$,"batchingColorTexture"),$._colorsTexture!==null&&tn.setValue(j,"batchingColorTexture",$._colorsTexture,O));const ts=ie.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&tt.update($,ie,Qn),(Pn||at.receiveShadow!==$.receiveShadow)&&(at.receiveShadow=$.receiveShadow,tn.setValue(j,"receiveShadow",$.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(ir.envMap.value=Ge,ir.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&Y.environment!==null&&(ir.envMapIntensity.value=Y.environmentIntensity),Pn&&(tn.setValue(j,"toneMappingExposure",T.toneMappingExposure),at.needsLights&&Qt(ir,zr),Re&&re.fog===!0&&be.refreshFogUniforms(ir,Re),be.refreshMaterialUniforms(ir,re,V,J,x.state.transmissionRenderTarget[D.id]),ad.upload(j,qt(at),ir,O)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(ad.upload(j,qt(at),ir,O),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&tn.setValue(j,"center",$.center),tn.setValue(j,"modelViewMatrix",$.modelViewMatrix),tn.setValue(j,"normalMatrix",$.normalMatrix),tn.setValue(j,"modelMatrix",$.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const fi=re.uniformsGroups;for(let rr=0,Ei=fi.length;rr<Ei;rr++){const sc=fi[rr];G.update(sc,Qn),G.bind(sc,Qn)}}return Qn}function Qt(D,Y){D.ambientLightColor.needsUpdate=Y,D.lightProbe.needsUpdate=Y,D.directionalLights.needsUpdate=Y,D.directionalLightShadows.needsUpdate=Y,D.pointLights.needsUpdate=Y,D.pointLightShadows.needsUpdate=Y,D.spotLights.needsUpdate=Y,D.spotLightShadows.needsUpdate=Y,D.rectAreaLights.needsUpdate=Y,D.hemisphereLights.needsUpdate=Y}function Xn(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(D,Y,ie){qe.get(D.texture).__webglTexture=Y,qe.get(D.depthTexture).__webglTexture=ie;const re=qe.get(D);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=ie===void 0,re.__autoAllocateDepthBuffer||Qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,Y){const ie=qe.get(D);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(D,Y=0,ie=0){k=D,U=Y,N=ie;let re=!0,$=null,Re=!1,ye=!1;if(D){const Ge=qe.get(D);if(Ge.__useDefaultFramebuffer!==void 0)je.bindFramebuffer(j.FRAMEBUFFER,null),re=!1;else if(Ge.__webglFramebuffer===void 0)O.setupRenderTarget(D);else if(Ge.__hasExternalTextures)O.rebindTextures(D,qe.get(D.texture).__webglTexture,qe.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const $e=D.depthTexture;if(Ge.__boundDepthTexture!==$e){if($e!==null&&qe.has($e)&&(D.width!==$e.image.width||D.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(D)}}const gt=D.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(ye=!0);const vt=qe.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(vt[Y])?$=vt[Y][ie]:$=vt[Y],Re=!0):D.samples>0&&O.useMultisampledRTT(D)===!1?$=qe.get(D).__webglMultisampledFramebuffer:Array.isArray(vt)?$=vt[ie]:$=vt,H.copy(D.viewport),X.copy(D.scissor),K=D.scissorTest}else H.copy(z).multiplyScalar(V).floor(),X.copy(oe).multiplyScalar(V).floor(),K=Ue;if(je.bindFramebuffer(j.FRAMEBUFFER,$)&&re&&je.drawBuffers(D,$),je.viewport(H),je.scissor(X),je.setScissorTest(K),Re){const Ge=qe.get(D.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ge.__webglTexture,ie)}else if(ye){const Ge=qe.get(D.texture),gt=Y||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ge.__webglTexture,ie||0,gt)}b=-1},this.readRenderTargetPixels=function(D,Y,ie,re,$,Re,ye){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=qe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ye!==void 0&&(Be=Be[ye]),Be){je.bindFramebuffer(j.FRAMEBUFFER,Be);try{const Ge=D.texture,gt=Ge.format,vt=Ge.type;if(!Z.textureFormatReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=D.width-re&&ie>=0&&ie<=D.height-$&&j.readPixels(Y,ie,re,$,lt.convert(gt),lt.convert(vt),Re)}finally{const Ge=k!==null?qe.get(k).__webglFramebuffer:null;je.bindFramebuffer(j.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(D,Y,ie,re,$,Re,ye){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=qe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ye!==void 0&&(Be=Be[ye]),Be){const Ge=D.texture,gt=Ge.format,vt=Ge.type;if(!Z.textureFormatReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=D.width-re&&ie>=0&&ie<=D.height-$){je.bindFramebuffer(j.FRAMEBUFFER,Be);const $e=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,$e),j.bufferData(j.PIXEL_PACK_BUFFER,Re.byteLength,j.STREAM_READ),j.readPixels(Y,ie,re,$,lt.convert(gt),lt.convert(vt),0);const St=k!==null?qe.get(k).__webglFramebuffer:null;je.bindFramebuffer(j.FRAMEBUFFER,St);const Ft=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await cA(j,Ft,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,$e),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Re),j.deleteBuffer($e),j.deleteSync(Ft),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,Y=null,ie=0){D.isTexture!==!0&&(Au("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,D=arguments[1]);const re=Math.pow(2,-ie),$=Math.floor(D.image.width*re),Re=Math.floor(D.image.height*re),ye=Y!==null?Y.x:0,Be=Y!==null?Y.y:0;O.setTexture2D(D,0),j.copyTexSubImage2D(j.TEXTURE_2D,ie,0,0,ye,Be,$,Re),je.unbindTexture()},this.copyTextureToTexture=function(D,Y,ie=null,re=null,$=0){D.isTexture!==!0&&(Au("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,D=arguments[1],Y=arguments[2],$=arguments[3]||0,ie=null);let Re,ye,Be,Ge,gt,vt,$e,St,Ft;const Ct=D.isCompressedTexture?D.mipmaps[$]:D.image;ie!==null?(Re=ie.max.x-ie.min.x,ye=ie.max.y-ie.min.y,Be=ie.isBox3?ie.max.z-ie.min.z:1,Ge=ie.min.x,gt=ie.min.y,vt=ie.isBox3?ie.min.z:0):(Re=Ct.width,ye=Ct.height,Be=Ct.depth||1,Ge=0,gt=0,vt=0),re!==null?($e=re.x,St=re.y,Ft=re.z):($e=0,St=0,Ft=0);const an=lt.convert(Y.format),Tt=lt.convert(Y.type);let at;Y.isData3DTexture?(O.setTexture3D(Y,0),at=j.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(O.setTexture2DArray(Y,0),at=j.TEXTURE_2D_ARRAY):(O.setTexture2D(Y,0),at=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,Y.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,Y.unpackAlignment);const wr=j.getParameter(j.UNPACK_ROW_LENGTH),Vt=j.getParameter(j.UNPACK_IMAGE_HEIGHT),Qn=j.getParameter(j.UNPACK_SKIP_PIXELS),Tr=j.getParameter(j.UNPACK_SKIP_ROWS),Pn=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,Ct.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ct.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Ge),j.pixelStorei(j.UNPACK_SKIP_ROWS,gt),j.pixelStorei(j.UNPACK_SKIP_IMAGES,vt);const zr=D.isDataArrayTexture||D.isData3DTexture,tn=Y.isDataArrayTexture||Y.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const ir=qe.get(D),ts=qe.get(Y),fi=qe.get(ir.__renderTarget),rr=qe.get(ts.__renderTarget);je.bindFramebuffer(j.READ_FRAMEBUFFER,fi.__webglFramebuffer),je.bindFramebuffer(j.DRAW_FRAMEBUFFER,rr.__webglFramebuffer);for(let Ei=0;Ei<Be;Ei++)zr&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,qe.get(D).__webglTexture,$,vt+Ei),D.isDepthTexture?(tn&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,qe.get(Y).__webglTexture,$,Ft+Ei),j.blitFramebuffer(Ge,gt,Re,ye,$e,St,Re,ye,j.DEPTH_BUFFER_BIT,j.NEAREST)):tn?j.copyTexSubImage3D(at,$,$e,St,Ft+Ei,Ge,gt,Re,ye):j.copyTexSubImage2D(at,$,$e,St,Ft+Ei,Ge,gt,Re,ye);je.bindFramebuffer(j.READ_FRAMEBUFFER,null),je.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else tn?D.isDataTexture||D.isData3DTexture?j.texSubImage3D(at,$,$e,St,Ft,Re,ye,Be,an,Tt,Ct.data):Y.isCompressedArrayTexture?j.compressedTexSubImage3D(at,$,$e,St,Ft,Re,ye,Be,an,Ct.data):j.texSubImage3D(at,$,$e,St,Ft,Re,ye,Be,an,Tt,Ct):D.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,$,$e,St,Re,ye,an,Tt,Ct.data):D.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,$,$e,St,Ct.width,Ct.height,an,Ct.data):j.texSubImage2D(j.TEXTURE_2D,$,$e,St,Re,ye,an,Tt,Ct);j.pixelStorei(j.UNPACK_ROW_LENGTH,wr),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Vt),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Qn),j.pixelStorei(j.UNPACK_SKIP_ROWS,Tr),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Pn),$===0&&Y.generateMipmaps&&j.generateMipmap(at),je.unbindTexture()},this.copyTextureToTexture3D=function(D,Y,ie=null,re=null,$=0){return D.isTexture!==!0&&(Au("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,re=arguments[1]||null,D=arguments[2],Y=arguments[3],$=arguments[4]||0),Au('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,Y,ie,re,$)},this.initRenderTarget=function(D){qe.get(D).__webglFramebuffer===void 0&&O.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?O.setTextureCube(D,0):D.isData3DTexture?O.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?O.setTexture2DArray(D,0):O.setTexture2D(D,0),je.unbindTexture()},this.resetState=function(){U=0,N=0,k=null,je.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ms}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}}class wy extends zi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cs,this.environmentIntensity=1,this.environmentRotation=new Cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class MP extends Mi{constructor(e=null,t=1,n=1,r,a,l,c,f,h=Si,p=Si,g,_){super(null,l,c,f,h,p,r,a,g,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class EP extends tc{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ty=new xn,Ag=new yM,Gf=new bl,Wf=new ue;class wP extends zi{constructor(e=new Er,t=new EP){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gf.copy(n.boundingSphere),Gf.applyMatrix4(r),Gf.radius+=a,e.ray.intersectsSphere(Gf)===!1)return;Ty.copy(r).invert(),Ag.copy(e.ray).applyMatrix4(Ty);const c=a/((this.scale.x+this.scale.y+this.scale.z)/3),f=c*c,h=n.index,g=n.attributes.position;if(h!==null){const _=Math.max(0,l.start),m=Math.min(h.count,l.start+l.count);for(let E=_,S=m;E<S;E++){const y=h.getX(E);Wf.fromBufferAttribute(g,y),Ay(Wf,y,f,r,e,t,this)}}else{const _=Math.max(0,l.start),m=Math.min(g.count,l.start+l.count);for(let E=_,S=m;E<S;E++)Wf.fromBufferAttribute(g,E),Ay(Wf,E,f,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){const c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Ay(o,e,t,n,r,a,l){const c=Ag.distanceSqToPoint(o);if(c<t){const f=new ue;Ag.closestPointToPoint(o,f),f.applyMatrix4(n);const h=r.ray.origin.distanceTo(f);if(h<r.near||h>r.far)return;a.push({distance:h,distanceToRay:Math.sqrt(c),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:l})}}class TP{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),a=0;t.push(0);for(let l=1;l<=e;l++)n=this.getPoint(l/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let r=0;const a=n.length;let l;t?l=t:l=e*n[a-1];let c=0,f=a-1,h;for(;c<=f;)if(r=Math.floor(c+(f-c)/2),h=n[r]-l,h<0)c=r+1;else if(h>0)f=r-1;else{f=r;break}if(r=f,n[r]===l)return r/(a-1);const p=n[r],_=n[r+1]-p,m=(l-p)/_;return(r+m)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);const l=this.getPoint(r),c=this.getPoint(a),f=t||(l.isVector2?new Wt:new ue);return f.copy(c).sub(l).normalize(),f}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new ue,r=[],a=[],l=[],c=new ue,f=new xn;for(let m=0;m<=e;m++){const E=m/e;r[m]=this.getTangentAt(E,new ue)}a[0]=new ue,l[0]=new ue;let h=Number.MAX_VALUE;const p=Math.abs(r[0].x),g=Math.abs(r[0].y),_=Math.abs(r[0].z);p<=h&&(h=p,n.set(1,0,0)),g<=h&&(h=g,n.set(0,1,0)),_<=h&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],c),l[0].crossVectors(r[0],a[0]);for(let m=1;m<=e;m++){if(a[m]=a[m-1].clone(),l[m]=l[m-1].clone(),c.crossVectors(r[m-1],r[m]),c.length()>Number.EPSILON){c.normalize();const E=Math.acos(ai(r[m-1].dot(r[m]),-1,1));a[m].applyMatrix4(f.makeRotationAxis(c,E))}l[m].crossVectors(r[m],a[m])}if(t===!0){let m=Math.acos(ai(a[0].dot(a[e]),-1,1));m/=e,r[0].dot(c.crossVectors(a[0],a[e]))>0&&(m=-m);for(let E=1;E<=e;E++)a[E].applyMatrix4(f.makeRotationAxis(r[E],m*E)),l[E].crossVectors(r[E],a[E])}return{tangents:r,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function u_(){let o=0,e=0,t=0,n=0;function r(a,l,c,f){o=a,e=c,t=-3*a+3*l-2*c-f,n=2*a-2*l+c+f}return{initCatmullRom:function(a,l,c,f,h){r(l,c,h*(c-a),h*(f-l))},initNonuniformCatmullRom:function(a,l,c,f,h,p,g){let _=(l-a)/h-(c-a)/(h+p)+(c-l)/p,m=(c-l)/p-(f-l)/(p+g)+(f-c)/g;_*=p,m*=p,r(l,c,_,m)},calc:function(a){const l=a*a,c=l*a;return o+e*a+t*l+n*c}}}const jf=new ue,om=new u_,am=new u_,lm=new u_;class AP extends TP{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new ue){const n=t,r=this.points,a=r.length,l=(a-(this.closed?0:1))*e;let c=Math.floor(l),f=l-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:f===0&&c===a-1&&(c=a-2,f=1);let h,p;this.closed||c>0?h=r[(c-1)%a]:(jf.subVectors(r[0],r[1]).add(r[0]),h=jf);const g=r[c%a],_=r[(c+1)%a];if(this.closed||c+2<a?p=r[(c+2)%a]:(jf.subVectors(r[a-1],r[a-2]).add(r[a-1]),p=jf),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let E=Math.pow(h.distanceToSquared(g),m),S=Math.pow(g.distanceToSquared(_),m),y=Math.pow(_.distanceToSquared(p),m);S<1e-4&&(S=1),E<1e-4&&(E=S),y<1e-4&&(y=S),om.initNonuniformCatmullRom(h.x,g.x,_.x,p.x,E,S,y),am.initNonuniformCatmullRom(h.y,g.y,_.y,p.y,E,S,y),lm.initNonuniformCatmullRom(h.z,g.z,_.z,p.z,E,S,y)}else this.curveType==="catmullrom"&&(om.initCatmullRom(h.x,g.x,_.x,p.x,this.tension),am.initCatmullRom(h.y,g.y,_.y,p.y,this.tension),lm.initCatmullRom(h.z,g.z,_.z,p.z,this.tension));return n.set(om.calc(f),am.calc(f),lm.calc(f)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ue().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:t_}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=t_);const um=`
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
`,cm=`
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
`,CP=`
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
`,RP=`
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
`,bP=`
  void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,PP=`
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
`,NP=`
  varying vec2 vUv;
  void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,LP=`
  precision highp float;
  uniform sampler2D uTex;
  uniform vec2 uZone;
  uniform float uDpr;
  uniform vec2 uRes;
  varying vec2 vUv;
  void main() {
    float y = uRes.y - gl_FragCoord.y / uDpr;
    if (y < uZone.x || y > uZone.y) discard;
    vec4 c = texture2D(uTex, vUv);
    // tiny noise breaks up 8-bit banding in the soft haze
    float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    c.rgb += n * (1.5 / 255.0) * step(0.0005, c.a);
    gl_FragColor = c;
  }
`,Cy=[[.75,.96,.27],[.66,.92,.22],[.86,1,.45],[.55,.82,.2],[.95,1,.75]],DP=[.38,.66,1];function OM(o){let e=o>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function fm(o,e,t,n,r=0,a=1){const l=OM(t),c=(e+1)*2,f=new Float32Array(o*c),h=new Float32Array(o*c),p=new Float32Array(o*c*4),g=new Float32Array(o*c*3),_=new Uint32Array(o*e*6);let m=0,E=0;for(let y=0;y<o;y++){const x=l()*2-1,P=l()*40,R=3+l()*9,T=.25+Math.pow(l(),2.2)*.85,F=l()<n?DP:Cy[Math.floor(l()*Cy.length)],U=m;for(let N=0;N<=e;N++){for(let k=-1;k<=1;k+=2)f[m]=r+N/e*(a-r),h[m]=k,p.set([x,P,R,T],m*4),g.set(F,m*3),m++;if(N<e){const k=U+N*2;_.set([k,k+1,k+2,k+1,k+3,k+2],E),E+=6}}}const S=new Er;return S.setAttribute("position",new En(new Float32Array(o*c*3),3)),S.setAttribute("aT",new En(f,1)),S.setAttribute("aSide",new En(h,1)),S.setAttribute("aStrand",new En(p,4)),S.setAttribute("aColor",new En(g,3)),S.setIndex(new En(_,1)),S.boundingSphere=new bl(new ue,1e9),S}function IP(o,e){const t=OM(e),n=new Float32Array(o),r=new Float32Array(o*4);for(let l=0;l<o;l++){n[l]=t();const c=t()<.12;r.set([(t()*2-1)*(c?1.6:1),t()*30,c?8+t()*18:1.5+t()*3,c?.05+t()*.12:.25+t()*.6],l*4)}const a=new Er;return a.setAttribute("position",new En(new Float32Array(o*3),3)),a.setAttribute("aT",new En(n,1)),a.setAttribute("aP",new En(r,4)),a.boundingSphere=new bl(new ue,1e9),a}function UP(o,e){const t=new AP(o.map(l=>new ue(l[0],l[1],l[2]*.25)),!1,"centripetal"),n=t.getSpacedPoints(e-1),r=new Float32Array(e*4);n.forEach((l,c)=>r.set([l.x,l.y,l.z*4,0],c*4));const a=new MP(r,e,1,yr,Kr);return a.minFilter=Si,a.magFilter=Si,a.needsUpdate=!0,{tex:a,len:t.getLength(),data:r}}function dm(o){const e=document.querySelector(o);if(!e)return null;const t=e.getBoundingClientRect();return{top:t.top+window.scrollY,bottom:t.bottom+window.scrollY,height:t.height}}function FP(o){const e=o&&o.clientWidth||window.innerWidth,t=o&&o.clientHeight||window.innerHeight,n=e<760,r=dm("#top")||{top:0},a=dm("#frost"),l=dm("#pricing"),c=Math.max(t,600),f=m=>m*e,h=[],g=(n?[[1.35,-.3,.3],[1.05,0,.26],[.7,.22,.16],[.35,.42,.08],[.12,.56,.03],[.2,.66,.08],[.55,.78,.16],[.82,.95,.18],[.9,1.2,.16],[.8,1.5,.15]]:[[1.3,-.5,.24],[1.02,-.12,.2],[.74,.2,.13],[.48,.46,.06],[.352,.665,.007],[.405,.775,.035],[.53,.9,.1],[.67,1.04,.09],[.72,1.25,.07],[.7,1.5,.065]]).map(([m,E,S])=>[f(m),r.top+E*c,S*e]),_=[g[4][0]+(n?6:10),g[4][1]];if(a){const m=a.bottom-a.top,E=Math.max(4,Math.round(m/(c*.75)));for(let S=1;S<=E;S++){const y=S/E,x=[.32,.18,.13,.3,.55,.82,.88,.7,.35,.14,.2,.45],P=x[(S-1)%x.length];g.push([f(P),a.top+y*m,(n?.26:.18)*e])}g.push([f(.5),a.bottom+c*.6,.08*e])}if(h.push({key:"hero",pts:g,strands:n?110:240,blur:!0,particles:n?260:520,seed:7,glow:_}),l){const m=(y,x,P)=>[f(y),l.top+x*c,P*c],E=n?[m(-.3,2.4,.1),m(.2,2.2,.1),m(.6,1.9,.14),m(.9,1.2,.16),m(1.1,.4,.18),m(1.4,-.1,.2)]:[m(-.25,1.32,.11),m(.15,1.13,.12),m(.48,1.06,.1),m(.75,.72,.14),m(.95,.28,.17),m(1.25,-.12,.2)];h.push({key:"wave1",pts:E,strands:n?90:150,blur:!1,particles:n?160:320,seed:21});const S=n?[m(-.3,.3,.05),m(.4,.05,.06),m(1.3,-.15,.06)]:[m(-.2,.12,.04),m(.3,-.02,.05),m(.66,.06,.06),m(.98,.3,.08),m(1.3,.5,.09)];h.push({key:"wave2",pts:S,strands:n?40:70,blur:!1,particles:0,seed:33})}return{bundles:h,zone:a,W:e,H:t,pricingTop:l?l.top:0}}function OP(o,{getScroll:e}){const t=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let n;try{n=new SP({canvas:o,antialias:!1,alpha:!0,powerPreference:"high-performance"})}catch{return o.style.display="none",{render(){},stop(){}}}const r=window.matchMedia("(pointer: coarse)").matches||window.innerWidth<760;let l=Math.min(window.devicePixelRatio||1,r?1.25:1.5);n.setPixelRatio(l),n.setClearColor(0,0);const c=new wy,f=new wy,h=.5,p=n.capabilities.isWebGL2&&(n.extensions.has("EXT_color_buffer_float")||n.extensions.has("EXT_color_buffer_half_float")),g=new yo(4,4,{depthBuffer:!1,minFilter:xr,magFilter:xr,type:p?Al:Jr}),_=new NM(-1,1,1,-1,0,1),m={uScroll:{value:0},uRes:{value:new Wt(1,1)},uTime:{value:0},uVel:{value:0},uZone:{value:new Wt(-1,-1)},uDpr:{value:l},uGrow:{value:t?1:0}};let E=[];const S=()=>{E.forEach(he=>{he.parent&&he.parent.remove(he),he.geometry.dispose()}),E=[]},y=(he,ge,Se)=>new es({vertexShader:he,fragmentShader:ge,uniforms:{...m,...Se},transparent:!0,depthTest:!1,depthWrite:!1,blending:km,blendEquation:ys,blendSrc:Tu,blendDst:Tu}),x=new Er;x.setAttribute("position",new En(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const P=new Sr(x,new es({vertexShader:NP,fragmentShader:LP,uniforms:{uTex:{value:g.texture},uZone:m.uZone,uDpr:m.uDpr,uRes:m.uRes},transparent:!0,depthTest:!1,depthWrite:!1,blending:km,blendEquation:ys,blendSrc:Tu,blendDst:Tu}));P.frustumCulled=!1,P.visible=!1,c.add(P);let R=null,T="",F=[];const U=[],N=[],k=(he,ge,Se)=>{const we=y(he,ge,Se);return U.push(we),we},b=he=>[he.W,he.H,he.zone?Math.round(he.zone.top):0,he.zone?Math.round(he.zone.bottom):0,he.pricingTop||0].join("|"),A=()=>{const he=FP(o),ge=b(he);if(R&&ge===T)return;T=ge,S(),U.forEach(Le=>Le.dispose()),U.length=0,N.forEach(Le=>Le.dispose()),N.length=0,F=[],R=he;const{W:Se,H:we}=R;n.setSize(Se,we,!1),g.setSize(Math.max(8,Math.round(Se*h)),Math.max(8,Math.round(we*h))),m.uRes.value.set(Se,we);const Ye=Se<760,_t=Math.max(we,600),rt=1024;R.bundles.forEach(Le=>{const{tex:j,len:Dt,data:Qe}=UP(Le.pts,rt);N.push(j);const Z={uPath:{value:j},uN:{value:rt},uLen:{value:Dt}},je=Ye?20:16,Et=Math.max(1,Math.ceil(Dt/(_t*.8))),qe=k(um,cm,{...Z,uWidth:{value:30},uAlpha:{value:(Le.key==="hero"?.036:.03)*2},uMode:{value:0},uPow:{value:2},uSmooth:{value:0}}),O=k(um,cm,{...Z,uWidth:{value:Le.key==="hero"?2.6:2.8},uAlpha:{value:Le.key==="hero"?.95:.9},uMode:{value:0},uPow:{value:1.6},uSmooth:{value:0}}),L=Le.blur&&R.zone?k(um,cm,{...Z,uDpr:{value:h},uWidth:{value:Ye?200:380},uAlpha:{value:.03},uMode:{value:1},uPow:{value:-1},uSmooth:{value:1}}):null,ne=Math.max(8,Math.round(Le.strands*.5)),xe=Math.max(8,Math.round(Le.strands/2));for(let _e=0;_e<Et;_e++){const pe=_e/Et,Ce=(_e+1)/Et,be=Math.max(0,Math.floor(pe*(rt-1))-2),Fe=Math.min(rt-1,Math.ceil(Ce*(rt-1))+2);let ut=1/0,Ee=-1/0,Pe=0;for(let ke=be;ke<=Fe;ke++){const ft=Qe[ke*4+1];ft<ut&&(ut=ft),ft>Ee&&(Ee=ft),Qe[ke*4+2]>Pe&&(Pe=Qe[ke*4+2])}const st=Math.max(8,Math.round(Dt/Et/je)),tt=(ke,ft,lt,At=c)=>{const G=new Sr(ke,ft);G.frustumCulled=!1,G.visible=!1,At.add(G),E.push(G),F.push({mesh:G,minY:ut,maxY:Ee,zmax:Pe,pad:80+lt,blur:At===f})};tt(fm(ne,st,Le.seed,.08,pe,Ce),qe,15),tt(fm(Le.strands,st,Le.seed,.08,pe,Ce),O,2),L&&tt(fm(xe,st,Le.seed+1,.2,pe,Ce),L,Ye?100:190,f)}if(Le.glow){const _e=new Er;_e.setAttribute("position",new En(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const pe=k(bP,PP,{uCenter:{value:new Wt(Le.glow[0],Le.glow[1])},uScale:{value:Ye?.7:1},uHaze:{value:new Wt(Se*.5,-we*.45)}}),Ce=new Sr(_e,pe);Ce.frustumCulled=!1,c.add(Ce),E.push(Ce),F.push({mesh:Ce,minY:Le.glow[1]-1500,maxY:Le.glow[1]+1500,zmax:0,pad:0})}if(Le.particles){const _e=IP(Le.particles,Le.seed+5),pe=new wP(_e,k(CP,RP,{...Z}));pe.frustumCulled=!1,c.add(pe),E.push(pe),F.push({mesh:pe,minY:-1/0,maxY:1/0,zmax:0,pad:0})}})};A();let H=0;const X=()=>{clearTimeout(H),H=setTimeout(A,220)};window.addEventListener("resize",X),window.addEventListener("fiber-rebuild",X);const K=new ResizeObserver(X);K.observe(document.body);let se=performance.now(),ce=16,ee=0,J=!1,V=!1;const le=he=>{l=he,n.setPixelRatio(l),n.setSize(R.W,R.H,!1),m.uDpr.value=l};let I=e(),z=0;const oe=performance.now();let Ue=document.hidden;const Q=()=>{Ue=document.hidden,se=performance.now()};return document.addEventListener("visibilitychange",Q),{render:he=>{if(Ue)return;const ge=he-se;if(se=he,ge<250&&!window.__noGov&&(ce+=(ge-ce)*.08,ce>(J?40:24)?ee++:ee=Math.max(0,ee-1),ee>40&&(ee=0,l>.8?le(Math.max(.75,+(l-.25).toFixed(2))):J||(J=!0))),J&&(V=!V,V))return;const Se=Math.min(ge/1e3,.05),we=e(),Ye=(we-I)/Math.max(Se,.001);I=we,z+=(Math.max(-1,Math.min(1,Ye/2500))-z)*Math.min(1,Se*6),m.uScroll.value=we,m.uTime.value=t?0:(he-oe)/1e3,m.uVel.value=t?0:z,t||(m.uGrow.value=Math.min(1,(he-oe)/1600)),R&&R.zone&&m.uZone.value.set(R.zone.top-we,R.zone.bottom-we);const _t=m.uGrow.value<1?2.7:1.1,rt=we-60,Le=we+R.H+60;let j=!1;for(let Dt=0;Dt<F.length;Dt++){const Qe=F[Dt],Z=Qe.maxY+Qe.pad+Qe.zmax*_t>rt&&Qe.minY-Qe.pad-Qe.zmax*_t<Le;Qe.mesh.visible=Z,Z&&Qe.blur&&(j=!0)}j=j&&R.zone&&R.zone.bottom>rt&&R.zone.top<Le,P.visible=j,j&&(n.setRenderTarget(g),n.setClearColor(0,0),n.clear(),n.render(f,_),n.setRenderTarget(null)),n.render(c,_)},stop(){clearTimeout(H),document.removeEventListener("visibilitychange",Q),window.removeEventListener("resize",X),window.removeEventListener("fiber-rebuild",X),K.disconnect(),S(),U.forEach(he=>he.dispose()),P.material.dispose(),x.dispose(),g.dispose(),N.forEach(he=>he.dispose()),n.dispose()}}}let Cg=null;function Ry(o){Cg=o}function Ed(o){const e=document.querySelector(o);e&&(Cg?Cg.scrollTo(e,{offset:-80,duration:1.4}):e.scrollIntoView({behavior:"smooth",block:"start"}))}const kP="a, button, [role='button'], input, label, summary, .btn, .plan, .slider, .int-node, .tab",zP=".cta-card, .panel, .fly-tile, .btn-lime, .sl-btn.ok, .pick-chip, .mark";function BP(){const o=kt.useRef(null),e=kt.useRef(null);return kt.useEffect(()=>{if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;const n=document.documentElement,r=o.current,a=e.current;let l=-100,c=-100,f=-100,h=-100,p=0,g=!1;const _=()=>{f+=(l-f)*.2,h+=(c-h)*.2,r.style.transform=`translate3d(${l}px, ${c}px, 0)`,a.style.transform=`translate3d(${f}px, ${h}px, 0)`,Math.abs(l-f)>.1||Math.abs(c-h)>.1?p=requestAnimationFrame(_):p=0},m=()=>{p||(p=requestAnimationFrame(_))},E=F=>{g!==F&&(g=F,n.classList.toggle("cur-on",F))},S=F=>{F.pointerType&&F.pointerType!=="mouse"||(g||(f=l=F.clientX,h=c=F.clientY,E(!0)),l=F.clientX,c=F.clientY,m())},y=F=>{const U=F.target;U instanceof Element&&(n.classList.toggle("cur-hover",!!U.closest(kP)),n.classList.toggle("cur-dark",!!U.closest(zP)))},x=()=>n.classList.add("cur-down"),P=()=>n.classList.remove("cur-down"),R=()=>E(!1),T=()=>g||l>0&&E(!0);return window.addEventListener("pointermove",S,{passive:!0}),window.addEventListener("pointerover",y,{passive:!0}),window.addEventListener("pointerdown",x,{passive:!0}),window.addEventListener("pointerup",P,{passive:!0}),document.documentElement.addEventListener("mouseleave",R),document.documentElement.addEventListener("mouseenter",T),()=>{cancelAnimationFrame(p),window.removeEventListener("pointermove",S),window.removeEventListener("pointerover",y),window.removeEventListener("pointerdown",x),window.removeEventListener("pointerup",P),document.documentElement.removeEventListener("mouseleave",R),document.documentElement.removeEventListener("mouseenter",T),n.classList.remove("cur-on","cur-hover","cur-dark","cur-down")}},[]),w.jsxs(w.Fragment,{children:[w.jsx("div",{className:"cursor-ring",ref:e,"aria-hidden":"true",children:w.jsx("i",{})}),w.jsx("div",{className:"cursor-dot",ref:o,"aria-hidden":"true",children:w.jsx("i",{})})]})}function hl({className:o=""}){return w.jsxs("svg",{className:o,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[w.jsx("path",{d:"M5.5 5.5 11.5 12l-6 6.5",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round",strokeLinejoin:"round",opacity:"0.55"}),w.jsx("path",{d:"M11.5 5.5 17.5 12l-6 6.5",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round",strokeLinejoin:"round"})]})}function Dd({size:o=22}){return w.jsx("span",{className:"mark",style:{width:o,height:o},children:w.jsx(hl,{})})}function HP(){const o=e=>t=>{t.preventDefault(),Ed(e)};return w.jsx("header",{className:"nav",children:w.jsxs("div",{className:"nav-in",children:[w.jsxs("a",{href:"#top",className:"brand",onClick:o("#top"),children:[w.jsx(Dd,{size:22}),w.jsx("span",{children:"Flowline"})]}),w.jsxs("nav",{className:"nav-links","aria-label":"Main",children:[w.jsx("a",{href:"#product",onClick:o("#product"),children:"Product"}),w.jsx("a",{href:"#how",onClick:o("#how"),children:"How it works"}),w.jsx("a",{href:"#customers",onClick:o("#customers"),children:"Customers"}),w.jsx("a",{href:"#pricing",onClick:o("#pricing"),children:"Pricing"})]}),w.jsxs("div",{className:"nav-right",children:[w.jsxs("span",{className:"status-pill mono",children:[w.jsx("i",{className:"live-dot"}),"all systems normal"]}),w.jsx("a",{href:"#start",className:"btn btn-lime btn-sm",onClick:o("#start"),children:"Start free"})]})]})})}const ic=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,by=new Map;function VP(o,e,t){const n=/(\d+(?:\.\d+)?)%/.exec(e||""),r=n?parseFloat(n[1]):85,a=`0px 0px -${Math.max(0,100-r)}% 0px`;let l=by.get(a);if(!l){const c=new WeakMap,f=new IntersectionObserver(h=>{h.forEach(p=>{if(p.isIntersecting||p.boundingClientRect.bottom<0){const g=c.get(p.target);g&&(c.delete(p.target),f.unobserve(p.target),g())}})},{rootMargin:a});l={io:f,cbs:c},by.set(a,l)}return l.cbs.set(o,t),l.io.observe(o),()=>{l.cbs.delete(o),l.io.unobserve(o)}}function jn(o="top 85%"){const e=kt.useRef(null),[t,n]=kt.useState(!1);return kt.useEffect(()=>{if(e.current){if(ic()){n(!0);return}return VP(e.current,o,()=>n(!0))}},[o]),[e,t]}function wd({as:o="span",children:e,className:t="",delay:n=0,step:r=.06,start:a}){const[l,c]=jn(a),f=[];let h=0;const p=(g,_)=>{if(typeof g=="string")g.split(/(\s+)/).forEach((m,E)=>{if(m)if(/^\s+$/.test(m))f.push(" ");else{const S=n+h++*r;f.push(w.jsx("span",{className:"w",style:{transitionDelay:`${S}s`},children:m},`${_}-${E}`))}});else if(g&&g.props){const m=n+h++*r;f.push(w.jsx("span",{className:"w",style:{transitionDelay:`${m}s`},children:g},`${_}-el`))}};return(Array.isArray(e)?e:[e]).forEach((g,_)=>p(g,_)),w.jsx(o,{ref:l,className:`words ${c?"in":""} ${t}`,children:f})}function Un({as:o="div",className:e="",delay:t=0,children:n,start:r,...a}){const[l,c]=jn(r);return w.jsx(o,{ref:l,className:`fade ${c?"in":""} ${e}`,style:{transitionDelay:`${t}s`},...a,children:n})}function Or({text:o,className:e="",speed:t=26,delay:n=0,as:r="span",start:a}){const[l,c]=jn(a),[f,h]=kt.useState(0);return kt.useEffect(()=>{if(!c)return;if(ic())return h(o.length);let p;const g=setTimeout(()=>{p=setInterval(()=>h(_=>_>=o.length?(clearInterval(p),_):_+1),t)},n*1e3);return()=>{clearTimeout(g),clearInterval(p)}},[c,o,t,n]),w.jsxs(r,{ref:l,className:`type ${e}`,"aria-label":o,children:[w.jsx("span",{"aria-hidden":"true",children:o.slice(0,f)}),w.jsx("span",{className:"type-ghost","aria-hidden":"true",children:o.slice(f)})]})}const Py=";:/\\|_-=+*<>01#";function GP({text:o,className:e=""}){const[t,n]=jn(),[r,a]=kt.useState(o.replace(/./g," "));return kt.useEffect(()=>{if(!n)return;if(ic())return a(o);let l=0;const c=setInterval(()=>{l++,a(o.split("").map((f,h)=>l>6+h*4?f:Py[Math.floor(Math.random()*Py.length)]).join("")),l>8+o.length*4&&clearInterval(c)},45);return()=>clearInterval(c)},[n,o]),w.jsx("span",{ref:t,className:`scramble ${e}`,"aria-label":o,children:r})}function po({to:o,duration:e=1.8,decimals:t=0,suffix:n="",prefix:r="",delay:a=0,className:l=""}){const[c,f]=jn(),[h,p]=kt.useState(0);kt.useEffect(()=>{if(!f)return;if(ic())return p(o);let _;const m=performance.now()+a*1e3,E=S=>{const y=Math.min(1,Math.max(0,(S-m)/(e*1e3))),x=1-Math.pow(1-y,3);p(o*x),y<1&&(_=requestAnimationFrame(E))};return _=requestAnimationFrame(E),()=>cancelAnimationFrame(_)},[f,o,e,a]);const g=h.toLocaleString("en-US",{minimumFractionDigits:t,maximumFractionDigits:t});return w.jsxs("span",{ref:c,className:l,children:[r,g,n]})}const Ny=["refunds over 5000","invoice reminder","weekly export","refunds over 5000","new customer sync"],Ly=["121 ms","388 ms","2.1 s","134 ms","129 ms","410 ms","96 ms"];function hm(o){return String(o).padStart(2,"0")}function WP(){const[o,e]=kt.useState([{id:3,time:"09:41:02",name:"refunds over 5000",ms:"129 ms"},{id:2,time:"09:38:57",name:"weekly export",ms:"2.1 s"},{id:1,time:"09:31:14",name:"invoice reminder",ms:"410 ms"}]);return kt.useEffect(()=>{let t=34862,n=4;const r=setInterval(()=>{t+=20+Math.floor(Math.random()*60);const a=`${hm(Math.floor(t/3600))}:${hm(Math.floor(t/60)%60)}:${hm(t%60)}`,l={id:n++,time:a,name:Ny[n%Ny.length],ms:Ly[n%Ly.length]};e(c=>[l,...c].slice(0,3))},2600);return()=>clearInterval(r)},[]),o}function pm({d:o}){return w.jsx("span",{className:"tool",children:w.jsx("svg",{viewBox:"0 0 16 16",width:"11",height:"11",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:w.jsx("path",{d:o})})})}function jP(){const o=WP(),e=kt.useRef(null),[t,n]=kt.useState(26);return kt.useEffect(()=>{const r=setInterval(()=>n(a=>a+1),6e4);return()=>clearInterval(r)},[]),kt.useEffect(()=>{const r=e.current;if(!r||window.matchMedia("(hover: none)").matches)return;let a=0,l=0,c=0,f=0,h=0;const p=()=>{c+=(a-c)*.08,f+=(l-f)*.08,r.style.setProperty("--rx",`${3-f*3}deg`),r.style.setProperty("--ry",`${-13+c*5}deg`),Math.abs(a-c)>.002||Math.abs(l-f)>.002?h=requestAnimationFrame(p):h=0},g=_=>{a=(_.clientX/window.innerWidth-.5)*2,l=(_.clientY/window.innerHeight-.5)*2,h||(h=requestAnimationFrame(p))};return window.addEventListener("pointermove",g,{passive:!0}),()=>{window.removeEventListener("pointermove",g),cancelAnimationFrame(h)}},[]),w.jsx("div",{className:"flow-stage",children:w.jsxs("div",{className:"flow-card",ref:e,children:[w.jsxs("div",{className:"flow-head",children:[w.jsx("span",{className:"fc-title",children:"Refunds over 5000"}),w.jsx("span",{className:"fc-sep"}),w.jsx("span",{className:"mono fc-meta",children:"3 steps / 1 branch"}),w.jsx("span",{className:"mono fc-running",children:"running"})]}),w.jsxs("div",{className:"fc-tools",children:[w.jsx(pm,{d:"M4 2.5 12 8l-3.6.8L7 12.5z"}),w.jsx(pm,{d:"M8 3v10M3 8h10"}),w.jsx(pm,{d:"M4 12V8a3 3 0 0 1 3-3h5M10 2.5 12.5 5 10 7.5"})]}),w.jsx("span",{className:"mono fc-zoom",children:"100%"}),w.jsxs("svg",{className:"fc-wires",viewBox:"0 0 600 300",preserveAspectRatio:"none","aria-hidden":"true",children:[w.jsx("path",{className:"wire",d:"M134 132 C 170 132, 170 66, 222 66"}),w.jsx("path",{className:"wire",d:"M134 132 C 170 132, 170 196, 222 196"}),w.jsx("path",{className:"wire",d:"M392 66 C 430 66, 420 130, 466 130"}),w.jsx("path",{className:"wire",d:"M392 196 C 430 196, 420 130, 466 130"}),w.jsx("path",{className:"wire-flow",d:"M134 132 C 170 132, 170 66, 222 66"}),w.jsx("path",{className:"wire-flow d2",d:"M392 66 C 430 66, 420 130, 466 130"})]}),w.jsxs("div",{className:"node n-refund",children:[w.jsx("b",{children:"Refund created"}),w.jsx("span",{className:"mono",children:"stripe"}),w.jsx("i",{className:"port r"}),w.jsx("i",{className:"port l"})]}),w.jsx("span",{className:"mono chip c-true",children:"true"}),w.jsx("span",{className:"mono chip c-else",children:"else"}),w.jsxs("div",{className:"node n-amount",children:[w.jsx("b",{children:"Amount over 5000"}),w.jsx("span",{className:"mono",children:"condition"}),w.jsx("i",{className:"port l"}),w.jsx("i",{className:"port r"})]}),w.jsxs("div",{className:"node n-log",children:[w.jsx("b",{children:"Log to warehouse"}),w.jsx("span",{className:"mono",children:"postgres"}),w.jsx("i",{className:"port l"}),w.jsx("i",{className:"port r"})]}),w.jsxs("div",{className:"node n-ask",children:[w.jsx("b",{children:"Ask finance"}),w.jsx("span",{className:"mono",children:"waiting on a yes"}),w.jsx("i",{className:"port l"})]}),w.jsxs("span",{className:"mono chip c-wait",children:[w.jsx("i",{className:"dot-g"})," ",t," min"]}),w.jsxs("div",{className:"fc-runs",children:[w.jsx("span",{className:"mono fc-label",children:"last runs"}),w.jsx("ul",{children:o.map((r,a)=>w.jsxs("li",{className:a===0?"new":"",children:[w.jsx("i",{className:a===0?"dot-l":"dot-g"}),w.jsx("span",{className:"mono t",children:r.time}),w.jsx("span",{className:"mono n",children:r.name}),w.jsx("span",{className:"mono ms",children:r.ms})]},r.id))})]})]})})}function XP(){return w.jsxs("section",{id:"top",className:"hero",children:[w.jsx("div",{className:"dotgrid","aria-hidden":"true"}),w.jsxs("div",{className:"wrap hero-in",children:[w.jsxs("div",{className:"hero-copy",children:[w.jsxs("span",{className:"badge-box mono load l1",children:[w.jsx("i",{className:"sq"})," open beta / 240 apps connected"]}),w.jsxs("h1",{className:"hero-title",children:[w.jsx("span",{className:"line load l2",children:"The handoffs run"}),w.jsxs("span",{className:"line load l3",children:[w.jsx("em",{children:"themselves"}),"."]})]}),w.jsx("p",{className:"hero-sub load l4",children:"Flowline runs the steps between your apps and only pings a person when it matters."}),w.jsxs("div",{className:"hero-ctas load l5",children:[w.jsx("a",{href:"#start",className:"btn btn-lime",onClick:o=>(o.preventDefault(),Ed("#start")),children:"Start free"}),w.jsxs("a",{href:"#product",className:"btn btn-ghost",onClick:o=>(o.preventDefault(),Ed("#product")),children:[w.jsx("svg",{width:"9",height:"10",viewBox:"0 0 9 10","aria-hidden":"true",children:w.jsx("path",{d:"M0 0 9 5 0 10z",fill:"currentColor"})}),"Watch a build, 2 minutes"]})]}),w.jsx("p",{className:"mono fine load l6",children:"free for 14 days / no card / no call with sales"})]}),w.jsx("div",{className:"load l7 flow-pos",children:w.jsx(jP,{})})]})]})}function YP(){const o=[["SL","slack"],["ST","stripe"],["PG","postgres"],["HS","hubspot"],["NO","notion"],["GM","gmail"],["WH","webhooks"],["+","233 more"]],[e,t]=kt.useState(0),[n,r]=jn("top 92%");return kt.useEffect(()=>{const a=setInterval(()=>t(l=>(l+1)%7),900);return()=>clearInterval(a)},[]),w.jsx("section",{className:"integrations",id:"product",children:w.jsxs("div",{className:"wrap",children:[w.jsx(Or,{className:"mono int-label",text:"connects to 240 apps, and to whatever you built yourself",speed:22,start:"top 92%"}),w.jsx("div",{ref:n,className:`int-row ${r?"in":""}`,children:o.map(([a,l],c)=>w.jsxs("div",{className:`int-node ${c===e?"on":""}`,style:{"--i":c},children:[w.jsx("span",{className:"int-ico mono",children:a}),w.jsx("span",{className:"mono int-name",children:l}),c<o.length-1&&w.jsx("span",{className:"int-link",children:c===e&&w.jsx("i",{className:"int-run"})})]},l))})]})})}function rc({badge:o,title:e,side:t,id:n,wide:r}){return w.jsxs("div",{className:`sec-head wrap ${r?"wide":""}`,id:n,children:[w.jsxs("div",{children:[w.jsxs(Un,{className:"badge mono-ish",children:[w.jsx("i",{className:"dot-l"})," ",o]}),w.jsx(wd,{as:"h2",className:"sec-title",step:.07,children:e})]}),w.jsx(wd,{as:"p",className:"sec-side",step:.025,delay:.25,children:t})]})}function kM(){return w.jsx("svg",{width:"11",height:"11",viewBox:"0 0 12 12",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:w.jsx("path",{d:"M2.5 6.5 5 9l4.5-6"})})}function qP(){const[o,e]=jn("top 80%"),t=[{n:"read refund",left:0,w:120,ms:120,cls:"lime"},{n:"check amount",left:120,w:8,ms:8,cls:"white"},{n:"branch, over 5000",left:128,w:3,ms:1,cls:"white"}],[n,r]=kt.useState(!1);return kt.useEffect(()=>{if(!e)return;const a=setTimeout(()=>r(!0),2300);return()=>clearTimeout(a)},[e]),w.jsxs("div",{ref:o,className:`card run-card ${e?"in":""}`,children:[w.jsxs("div",{className:"rc-head",children:[w.jsx("span",{className:"mono",children:"run 41982"}),w.jsx("span",{className:`mono rc-done ${n?"show":""}`,children:"finished in 129 ms"})]}),w.jsxs("div",{className:"rc-rows",children:[t.map((a,l)=>w.jsxs("div",{className:"rc-row",style:{"--d":`${.2+l*.55}s`},children:[w.jsx("span",{className:"rc-ico",children:w.jsx(kM,{})}),w.jsx("span",{className:"mono rc-name",children:a.n}),w.jsx("span",{className:"rc-track",children:w.jsx("i",{className:`rc-bar ${a.cls}`,style:{left:`${a.left/200*100}%`,"--w":`${Math.max(a.w/200*100,1.2)}%`}})}),w.jsxs("span",{className:"mono rc-ms",children:[e?w.jsx(po,{to:a.ms,duration:.6,delay:.2+l*.55}):0," ms"]})]},a.n)),w.jsxs("div",{className:"rc-row wait",style:{"--d":"1.9s"},children:[w.jsx("span",{className:"rc-ico",children:w.jsxs("svg",{width:"11",height:"11",viewBox:"0 0 12 12",fill:"none",stroke:"currentColor",strokeWidth:"1.3","aria-hidden":"true",children:[w.jsx("circle",{cx:"6",cy:"6",r:"4.6"}),w.jsx("path",{d:"M6 3.5V6l1.6 1.2",strokeLinecap:"round"})]})}),w.jsx("span",{className:"mono rc-name",children:"ask finance"}),w.jsx("span",{className:"rc-track",children:w.jsx("i",{className:"rc-bar hatch",style:{left:"65%","--w":"11%"}})}),w.jsx("span",{className:"mono rc-ms",children:"on Dana"})]})]}),w.jsx("div",{className:"rc-axis mono",children:[0,50,100,150,200].map(a=>w.jsx("span",{children:a===200?"200 ms":a},a))})]})}function $P(){const[o,e]=jn("top 80%"),[t,n]=kt.useState(0),[r,a]=kt.useState(26);return kt.useEffect(()=>{if(!e)return;const l=setTimeout(()=>n(1),700),c=setTimeout(()=>n(2),1500),f=setTimeout(()=>a(27),4200);return()=>[l,c,f].forEach(clearTimeout)},[e]),w.jsxs("div",{ref:o,className:`card slack-card ${e?"in":""} stage-${t}`,children:[w.jsxs("div",{className:"sl-head",children:[w.jsx("span",{children:"#finance"}),w.jsx("span",{className:"mono muted",children:"today"})]}),w.jsxs("div",{className:"sl-typing","aria-hidden":"true",children:[w.jsx("i",{}),w.jsx("i",{}),w.jsx("i",{})]}),w.jsxs("div",{className:"sl-msg",children:[w.jsxs("div",{className:"sl-meta",children:[w.jsx(Dd,{size:20}),w.jsx("b",{children:"Flowline"}),w.jsx("span",{className:"mono muted sl-time",children:"9:41"})]}),w.jsx("p",{className:"sl-text",children:"Refund of 6,400 for Northwind is over your limit. Send it?"}),w.jsxs("div",{className:"sl-quote",children:[w.jsx("span",{className:"mono muted",children:"amount"}),w.jsx("span",{children:"6,400 USD"}),w.jsx("span",{className:"mono muted",children:"customer"}),w.jsx("span",{children:"Northwind"}),w.jsx("span",{className:"mono muted",children:"rule"}),w.jsx("span",{className:"big",children:"over 5,000 needs a human"})]}),w.jsxs("div",{className:"sl-actions",children:[w.jsxs("button",{className:"sl-btn ok",type:"button",children:[w.jsx(kM,{})," Approve"]}),w.jsxs("button",{className:"sl-btn",type:"button",children:[w.jsxs("svg",{width:"9",height:"9",viewBox:"0 0 10 10","aria-hidden":"true",children:[w.jsx("rect",{x:"1.5",y:"1",width:"2.2",height:"8",fill:"currentColor"}),w.jsx("rect",{x:"6.3",y:"1",width:"2.2",height:"8",fill:"currentColor"})]}),"Hold"]}),w.jsxs("span",{className:"mono muted sl-wait",children:["waiting ",r," min"]})]})]})]})}function KP(){const[o,e]=jn("top 82%"),t=[["mon",.28],["tue",.36],["wed",.5],["thu",.64],["fri",.76],["sat",.9]];return w.jsxs("div",{ref:o,className:`card bars-card ${e?"in":""}`,children:[w.jsxs("div",{className:"bc-head mono",children:[w.jsx("span",{className:"muted",children:"runs per weekday"}),w.jsxs("span",{children:[e?w.jsx(po,{to:62e3,duration:1.6}):0," average"]})]}),w.jsx("div",{className:"bc-stage",children:t.map(([n,r],a)=>w.jsxs("div",{className:`iso ${n==="sat"?"hot":""}`,style:{"--h":r,"--i":a},children:[w.jsxs("div",{className:"iso-col",children:[w.jsx("span",{className:"iso-lid"}),w.jsxs("span",{className:"iso-box",children:[w.jsx("i",{className:"f-top"}),w.jsx("i",{className:"f-left"}),w.jsx("i",{className:"f-right"})]})]}),w.jsx("span",{className:"mono iso-day",children:n})]},n))})]})}function mm({num:o,title:e,text:t,children:n,flip:r}){return w.jsxs("div",{className:`feat wrap ${r?"flip":""}`,children:[w.jsxs("div",{className:"feat-copy",children:[w.jsx(GP,{text:o,className:"mono feat-num"}),w.jsx(wd,{as:"h3",className:"feat-title",step:.05,children:e}),w.jsx(Un,{as:"p",className:"feat-text",delay:.2,children:t})]}),w.jsx("div",{className:"feat-vis",children:n})]})}function ZP(){return w.jsxs("section",{className:"features",id:"how",children:[w.jsx(rc,{badge:"how it works",title:["Most of a process is ",w.jsx("em",{children:"glue"},"g"),"."],side:"Copy this into that. Check it went through. Ask Dana if it is fine. Flowline takes the glue and leaves you the decisions."}),w.jsx("div",{className:"wrap",children:w.jsx("hr",{className:"rule"})}),w.jsx(mm,{num:"01",title:"One canvas, every branch",text:w.jsxs(w.Fragment,{children:["Drop a trigger, add a condition, split the path.",w.jsx("br",{}),"A step that fails at 3am is retried four times."]}),children:w.jsx(qP,{})}),w.jsx("div",{className:"wrap",children:w.jsx("hr",{className:"rule"})}),w.jsx(mm,{flip:!0,num:"02",title:"Approvals where people already are",text:w.jsxs(w.Fragment,{children:["Send a step to Slack, get a yes or a no, keep moving.",w.jsx("br",{}),"Nobody learns another dashboard."]}),children:w.jsx($P,{})}),w.jsx("div",{className:"wrap",children:w.jsx("hr",{className:"rule"})}),w.jsx(mm,{num:"03",title:"Every run is on the record",text:w.jsxs(w.Fragment,{children:["Inputs, outputs and timings for 90 days.",w.jsx("br",{}),"Replay any run before you trust it with money."]}),children:w.jsx(KP,{})})]})}const QP=[{t:"The",l:0},{t:"best",l:0},{t:"workflow",l:0},{t:"is",l:0},{t:"the",l:0},{t:"one",l:0},{t:"nobody",l:1,em:!0},{t:"mentions",l:1,em:!0},{t:"in",l:1},{t:"standup.",l:1}],Dy="[ what we are actually selling ]";function JP(){const o=kt.useRef(null),e=kt.useRef(null),t=kt.useRef(null),n=kt.useRef(null);return kt.useEffect(()=>{const r=e.current,a=r.querySelectorAll(".pw"),l=ic(),c=window.innerWidth<760,f=c?116:140,h=c?140:180,p=hr.context(()=>{hr.set(r,{width:f,height:f,borderRadius:34,xPercent:-50,yPercent:-50}),hr.set(a,{opacity:0,filter:"blur(10px)",y:16});const R=hr.timeline({defaults:{ease:"none"},scrollTrigger:l?void 0:{trigger:o.current,start:"top top",end:"bottom bottom",scrub:.25,invalidateOnRefresh:!0}});R.to(r,{width:()=>window.innerWidth+24,height:()=>Math.min(window.innerHeight*.62,c?520:600),borderRadius:26,duration:.26,ease:"power2.inOut"}).to(r.querySelector(".p-copy"),{opacity:1,duration:.02},.24).to({n:0},{n:Dy.length,duration:.14,onUpdate(){t.current.textContent=Dy.slice(0,Math.round(this.targets()[0].n))}},.24).to(a,{opacity:1,filter:"blur(0px)",y:0,stagger:.035,duration:.08},.27).to(r.querySelector(".p-logo"),{y:()=>window.innerWidth<760?70:52,duration:.12},.2).to({},{duration:.12}).to(r.querySelector(".p-copy"),{opacity:0,filter:"blur(8px)",duration:.08}).to(r.querySelector(".p-logo"),{y:0,duration:.2,ease:"power2.inOut"},"<").to(r,{width:h,height:h,borderRadius:34,duration:.2,ease:"power2.inOut"},"<"),l&&R.progress(1)},o),g=n.current;let _=0,m=1,E="";const S=()=>{const R=document.querySelector(".hub-slot");if(!R||!o.current)return;const T=window.scrollY,F=o.current.getBoundingClientRect(),U=R.getBoundingClientRect(),N=window.innerHeight;_=T+(F.bottom-N),m=Math.max(_+50,T+(U.top+U.height/2)-N*.62)};let y=0;const x=()=>{E!=="fly"&&++y%45===0&&S();const R=document.querySelector(".hub-slot");if(!R||!o.current)return;const T=window.scrollY,F=hr.utils.clamp(0,1,(T-_)/(m-_));if(F<=0){if(E==="idle")return;E="idle",r.style.visibility="visible",g.style.opacity=0,R.classList.remove("landed");return}if(F>=1){if(E==="landed")return;E="landed",r.style.visibility="hidden",g.style.opacity=0,R.classList.add("landed");return}E="fly";const U=F<.5?2*F*F:1-Math.pow(-2*F+2,2)/2,N=r.getBoundingClientRect(),k=R.getBoundingClientRect();r.style.visibility="hidden",R.classList.remove("landed");const b=N.left+(k.left-N.left)*U,A=N.top+(k.top-N.top)*U,H=N.width+(k.width-N.width)*U;g.style.opacity=1,g.style.transform=`translate3d(${b}px, ${A}px, 0)`,g.style.width=`${H}px`,g.style.height=`${H}px`,g.style.setProperty("--p",U)};S();const P=()=>{S(),E=""};return Mt.addEventListener("refresh",P),hr.ticker.add(x),()=>{hr.ticker.remove(x),Mt.removeEventListener("refresh",P),p.revert()}},[]),w.jsxs("section",{className:"panel-sec",ref:o,children:[w.jsx("div",{className:"panel-sticky",children:w.jsxs("div",{className:"panel",ref:e,children:[w.jsx("div",{className:"p-dots","aria-hidden":"true"}),w.jsxs("div",{className:"p-copy",children:[w.jsx("span",{className:"mono p-label",ref:t}),w.jsx("h2",{className:"p-title",children:[0,1].map(r=>w.jsx("span",{className:"p-line",children:QP.filter(a=>a.l===r).map((a,l)=>w.jsxs("span",{className:`pw ${a.em?"em":""}`,children:[a.t," "]},l))},r))})]}),w.jsx("span",{className:"p-logo",children:w.jsx(hl,{})})]})}),w.jsxs("div",{className:"fly-tile",ref:n,"aria-hidden":"true",children:[w.jsx("span",{className:"ft-a",children:w.jsx("span",{className:"p-logo",children:w.jsx(hl,{})})}),w.jsx("span",{className:"ft-b",children:w.jsx(hl,{})})]})]})}function eN(){const[o,e]=jn("top 80%");return w.jsxs("div",{ref:o,className:`rt-stage ${e?"in":""}`,children:[w.jsxs("svg",{className:"rt-lines",viewBox:"0 0 400 200",preserveAspectRatio:"none","aria-hidden":"true",children:[w.jsx("path",{d:"M70 120 H330",className:"rt-solid"}),w.jsx("path",{d:"M120 60 C150 70, 170 100, 200 120",className:"rt-dash"}),w.jsx("path",{d:"M280 60 C250 70, 230 100, 200 120",className:"rt-dash"}),w.jsx("circle",{r:"2.6",className:"rt-pulse",children:w.jsx("animateMotion",{dur:"2.4s",repeatCount:"indefinite",path:"M70 120 H330"})}),w.jsx("circle",{r:"2.6",className:"rt-pulse",children:w.jsx("animateMotion",{dur:"3.1s",repeatCount:"indefinite",path:"M280 60 C250 70, 230 100, 200 120"})}),w.jsx("circle",{r:"2.6",className:"rt-pulse",children:w.jsx("animateMotion",{dur:"2.8s",begin:"0.8s",repeatCount:"indefinite",path:"M120 60 C150 70, 170 100, 200 120"})})]}),w.jsxs("div",{className:"rt-node",style:{left:"29%",top:"26%"},children:[w.jsx("span",{className:"mono",children:"ST"}),w.jsx("em",{className:"mono",children:"stripe"})]}),w.jsxs("div",{className:"rt-node",style:{left:"71%",top:"26%"},children:[w.jsx("span",{className:"mono",children:"PG"}),w.jsx("em",{className:"mono",children:"postgres"})]}),w.jsxs("div",{className:"rt-node",style:{left:"16%",top:"60%"},children:[w.jsx("span",{className:"mono",children:"SL"}),w.jsx("em",{className:"mono",children:"slack"})]}),w.jsxs("div",{className:"rt-node",style:{left:"84%",top:"60%"},children:[w.jsx("span",{className:"mono",children:"HS"}),w.jsx("em",{className:"mono",children:"hubspot"})]}),w.jsx("div",{className:"rt-glow"}),w.jsx("div",{className:"hub-slot",children:w.jsx("span",{className:"hub",children:w.jsx(hl,{})})})]})}function tN(){const[o,e]=jn("top 80%"),t=[["eu-central-1","Frankfurt",46,!0],["us-east-1","Virginia",38],["ap-southeast-2","Sydney",16]];return w.jsx("div",{ref:o,className:`regions ${e?"in":""}`,children:t.map(([n,r,a,l],c)=>w.jsxs("div",{className:"rg-row",style:{"--d":`${.2+c*.25}s`,"--w":`${a}%`},children:[w.jsxs("div",{children:[w.jsx("span",{className:"mono rg-code",children:n}),w.jsx("span",{className:"rg-city",children:r})]}),w.jsx("span",{className:`rg-track ${l?"hot":""}`,children:w.jsx("i",{})}),w.jsxs("span",{className:"mono rg-pct",children:[e?w.jsx(po,{to:a,duration:1.2,delay:.2+c*.25}):0,"%"]})]},n))})}function nN(){return w.jsxs("section",{className:"reliability",children:[w.jsx(rc,{badge:"reliability",title:[w.jsx("em",{children:"Boring"},"b")," in the ways that matter."],side:"Credentials, retries, rate limits, residency. The parts nobody shows off, and the parts that decide the year."}),w.jsxs("div",{className:"wrap rel-grid",children:[w.jsxs(Un,{className:"card rel-card",children:[w.jsx("h3",{className:"rel-title",children:"One runtime, every app"}),w.jsx("p",{className:"rel-text",children:"Flowline holds the credentials, retries and rate limits, so a step behaves the same on Stripe or on the API you wrote last week."}),w.jsx(Or,{className:"mono cap",text:"one runtime, every connection"}),w.jsx(eN,{}),w.jsx(Or,{className:"mono cap",text:"credentials, retries, rate limits, replay",delay:.6})]}),w.jsxs(Un,{className:"card rel-card",delay:.12,children:[w.jsx("h3",{className:"rel-title",children:"Runs where your data lives"}),w.jsx("p",{className:"rel-text",children:"Pick Frankfurt, Virginia or Sydney. Payloads and logs stay in the region you chose, and the audit trail says so in writing."}),w.jsx(Or,{className:"mono cap",text:"where runs executed, last 24 hours"}),w.jsx(tN,{}),w.jsxs("div",{className:"rg-foot",children:[w.jsxs("svg",{width:"10",height:"11",viewBox:"0 0 10 11",fill:"none",stroke:"currentColor",strokeWidth:"1.2","aria-hidden":"true",children:[w.jsx("rect",{x:"1",y:"4.5",width:"8",height:"6",rx:"1"}),w.jsx("path",{d:"M3 4.5V3a2 2 0 0 1 4 0v1.5"})]}),w.jsx(Or,{className:"mono cap",text:"a payload never leaves the lane it started in",delay:.6})]})]})]})]})}const iN=["mon","tue","wed","thu","fri","sat","sun"],rN=[["#8a7f72","#d9c3a8","MS"],["#6f6a66","#cfc6bd","OB"],["#5b4a3e","#b48f73","TE"],["#4d4440","#a88b77","JR"],["#3b2f2c","#d2a48f","AN"]];function sN(){const[o,e]=jn("top 82%");return w.jsxs("div",{ref:o,className:`heat ${e?"in":""}`,children:[w.jsxs("div",{className:"heat-y mono",children:[w.jsx("span",{children:"09"}),w.jsx("span",{children:"11"}),w.jsx("span",{children:"13"}),w.jsx("span",{children:"15"})]}),w.jsx("div",{className:"heat-cols",children:iN.map((t,n)=>w.jsxs("div",{className:`heat-col ${n>4?"weekend":""} ${t==="tue"?"today":""}`,children:[w.jsx("div",{className:"heat-cells",children:Array.from({length:8}).map((r,a)=>{const l=n===5&&a>5||n===6&&a>1,c=t==="tue"&&a===5;return w.jsx("i",{className:`${c?"hot":""} ${l?"empty":""}`,style:{"--d":`${(n*8+a)*.012}s`}},a)})}),w.jsx("span",{className:"mono heat-day",children:t})]},t))})]})}function oN(){const[o,e]=jn("top 82%"),t=36,n=2*Math.PI*t;return w.jsxs("div",{ref:o,className:`ring ${e?"in":""}`,children:[w.jsxs("svg",{viewBox:"0 0 90 90","aria-hidden":"true",children:[w.jsx("circle",{cx:"45",cy:"45",r:t,className:"ring-bg"}),w.jsx("circle",{cx:"45",cy:"45",r:t,className:"ring-fg",style:{strokeDasharray:n,strokeDashoffset:e?n*.18:n}})]}),w.jsx("span",{className:"ring-val",children:w.jsxs("span",{children:[e?w.jsx(po,{to:82,duration:1.6}):0,"%"]})})]})}function aN(){const[o,e]=jn("top 85%");return w.jsxs("svg",{ref:o,className:`waves ${e?"in":""}`,viewBox:"0 -4 360 58",preserveAspectRatio:"none","aria-hidden":"true",children:[w.jsx("path",{d:"M0 10 C 40 10, 50 40, 90 40 S 140 10, 180 10 S 230 40, 270 40 S 320 10, 360 10",className:"wv-grey",pathLength:"1"}),w.jsx("path",{d:"M0 40 C 40 40, 50 10, 90 10 S 140 40, 180 40 S 230 10, 270 10 S 320 40, 360 40",className:"wv-lime",pathLength:"1"}),[67,135,225,293].map((r,a)=>w.jsx("circle",{cx:r,cy:"25",r:"3.6",className:"wv-dot",style:{"--d":`${.5+a*.25}s`}},r))]})}function lN(){const[o,e]=jn("top 85%"),t=[],n=(a,l)=>a>1&&a<7&&l>1&&l<6||a>5&&a<9&&l>5&&l<10||a>11&&a<16&&l>0&&l<5||a>12&&a<17&&l>4&&l<9||a>16&&a<26&&l>0&&l<6||a>22&&a<27&&l>6&&l<10;for(let a=0;a<11;a++)for(let l=0;l<28;l++)n(l,a)&&t.push([l,a]);const r=[["iad",46,4,2],["fra",38,13,1.5],["syd",16,24,8]];return w.jsxs("div",{ref:o,className:`map ${e?"in":""}`,children:[w.jsx("svg",{viewBox:"0 0 28 11","aria-hidden":"true",children:t.map(([a,l])=>w.jsx("circle",{cx:a+.5,cy:l+.5,r:"0.22"},`${a}-${l}`))}),r.map(([a,l,c,f],h)=>w.jsxs("span",{className:"pin mono",style:{left:`${(c+.5)/28*100}%`,top:`${(f+.5)/11*100}%`,"--d":`${.3+h*.3}s`},children:[w.jsx("i",{}),w.jsxs("b",{children:[a," ",l,"%"]})]},a))]})}function uN(){return w.jsxs("section",{className:"tuesday",id:"customers",children:[w.jsx(rc,{badge:"daily view",title:["A ",w.jsx("em",{children:"Tuesday"},"t"),", seen from Flowline."],side:"The screen people actually keep open: what ran, what is queued, and who still owes an answer."}),w.jsxs("div",{className:"wrap tue-grid",children:[w.jsxs(Un,{className:"card tue-week",children:[w.jsxs("div",{className:"tw-head",children:[w.jsx(Or,{className:"mono cap",text:"this week, run by run"}),w.jsxs("span",{className:"mono next-chip",children:[w.jsxs("svg",{width:"11",height:"11",viewBox:"0 0 12 12",fill:"none",stroke:"currentColor",strokeWidth:"1.3","aria-hidden":"true",children:[w.jsx("circle",{cx:"6",cy:"6",r:"4.6"}),w.jsx("path",{d:"M6 3.5V6l1.6 1.2",strokeLinecap:"round"})]}),w.jsx(Or,{text:"next run in 12 min",delay:.3})]})]}),w.jsx(sN,{})]}),w.jsxs(Un,{className:"card tue-ring",delay:.1,children:[w.jsx(Or,{className:"mono cap",text:"hands off"}),w.jsx(oN,{}),w.jsx("p",{className:"tr-text",children:"of steps finish without a person in the loop"})]}),w.jsxs(Un,{className:"card tue-small",delay:.05,children:[w.jsx(Or,{className:"mono cap",text:"waiting on people"}),w.jsx("div",{className:"avatars",children:rN.map(([o,e,t],n)=>w.jsx("span",{className:"av",style:{"--a":o,"--b":e,"--i":n},children:w.jsx("i",{})},t))}),w.jsxs("p",{className:"ts-big",children:[w.jsx("b",{children:w.jsx(po,{to:3,duration:1})})," approvals"]}),w.jsx("p",{className:"ts-note",children:"Longest wait: 26 minutes, in #finance"})]}),w.jsxs(Un,{className:"card tue-small",delay:.12,children:[w.jsx(Or,{className:"mono cap",text:"failures and recoveries"}),w.jsx(aN,{}),w.jsxs("p",{className:"legend mono",children:[w.jsxs("span",{children:[w.jsx("i",{className:"dot-l"})," recovered"]}),w.jsxs("span",{children:[w.jsx("i",{className:"dot-g"})," failed hard"]})]})]}),w.jsxs(Un,{className:"card tue-small",delay:.19,children:[w.jsx(Or,{className:"mono cap",text:"where it ran"}),w.jsx(lN,{}),w.jsx("p",{className:"ts-note",children:"Every run stays in the region that started it"})]})]})]})}function cN(){const[o,e]=jn("top 85%"),t=[0,4,3,7,6,10,9,13,12,16,15,18,17,21,20,24,23,27,26,30],n=t.map((r,a)=>`${a===0?"M":"L"}${a/(t.length-1)*270} ${40-r*1.2}`).join(" ");return w.jsxs("svg",{ref:o,className:`spark ${e?"in":""}`,viewBox:"0 -6 274 52",preserveAspectRatio:"none","aria-hidden":"true",children:[w.jsx("defs",{children:w.jsxs("linearGradient",{id:"spk",x1:"0",x2:"1",children:[w.jsx("stop",{offset:"0",stopColor:"#bff346",stopOpacity:"0.35"}),w.jsx("stop",{offset:"1",stopColor:"#bff346"})]})}),w.jsx("path",{d:n,pathLength:"1",className:"spark-line"}),w.jsx("circle",{cx:"270",cy:40-30*1.2,r:"2.6",className:"spark-dot"}),w.jsx("path",{d:"M270 4 V46",className:"spark-tick"})]})}function fN(){const[o,e]=jn("top 85%");return w.jsx("div",{ref:o,className:`meter ${e?"in":""}`,children:Array.from({length:14}).map((t,n)=>w.jsx("i",{className:n<11?"lit":"",style:{"--d":`${.15+n*.07}s`,"--k":n/11}},n))})}function dN(){const[o,e]=jn("top 85%");return w.jsx("div",{ref:o,className:`pbar ${e?"in":""}`,children:w.jsx("i",{})})}function hN(){const o=[["We killed four scripts nobody wanted to own and a spreadsheet that had been lying to us.","Marta Silvani","head of operations, Fielder"],["Finance stopped asking me for the weekly export. It just lands in the channel now.","Owen Brandt","data lead, Cassette"],["What sold my team was the log. When something breaks we see the exact payload.","Tom Ekelund","cto, Bright Coast"]];return w.jsxs("section",{className:"numbers",children:[w.jsx(rc,{badge:"case studies",title:["Numbers we did ",w.jsx("em",{children:"not"},"n")," have to explain away."],side:"Counted across every account, including the ones that churned. An honest average, not a best case."}),w.jsx("div",{className:"wrap",children:w.jsx("hr",{className:"rule"})}),w.jsxs("div",{className:"wrap num-grid",children:[w.jsxs(Un,{className:"num",children:[w.jsx("span",{className:"mono cap",children:"volume"}),w.jsx("span",{className:"num-big",children:w.jsx(po,{to:62e3,duration:2.2})}),w.jsx("span",{className:"mono cap",children:"runs handled on an average weekday"}),w.jsx(cN,{}),w.jsx(Un,{as:"span",className:"mono pill",delay:1.6,children:"up 18% since March"})]}),w.jsxs(Un,{className:"num",delay:.1,children:[w.jsx("span",{className:"mono cap",children:"time back"}),w.jsx("span",{className:"num-big",children:w.jsx(po,{to:11,duration:2.2})}),w.jsx("span",{className:"mono cap",children:"hours a week given back per person"}),w.jsx(fN,{}),w.jsx(Un,{as:"span",className:"mono pill",delay:1.8,children:"measured across 1,400 teams"})]}),w.jsxs(Un,{className:"num",delay:.2,children:[w.jsx("span",{className:"mono cap",children:"first attempt"}),w.jsx("span",{className:"num-big",children:w.jsx(po,{to:98,duration:2.2,suffix:"%"})}),w.jsx("span",{className:"mono cap",children:"of runs finish on the first attempt"}),w.jsx(dN,{})]})]}),w.jsx("div",{className:"wrap quote-grid",children:o.map(([e,t,n],r)=>w.jsxs(Un,{className:"quote",delay:.1*r,children:[w.jsx("i",{className:"q-dash"}),w.jsx("p",{children:e}),w.jsx("b",{children:t}),w.jsx("span",{className:"mono cap",children:n})]},t))})]})}const Xf=[{name:"Starter",price:29,runs:3e3,feats:["3,000 runs a month","10 workflows","7 days of run history","email support"],cta:"Start free"},{name:"Team",price:89,runs:3e4,feats:["30,000 runs a month","unlimited workflows","90 days of run history","Slack approvals and code steps"],cta:"Start free",pick:!0},{name:"Scale",price:290,runs:3e5,feats:["300,000 runs a month","single sign on and audit log","1 year of run history","named engineer, 4 hour response"],cta:"Talk to us"}];function pN(){return w.jsx("svg",{width:"11",height:"11",viewBox:"0 0 12 12",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:w.jsx("path",{d:"M2.5 6.5 5 9l4.5-6"})})}function mN(){const[o,e]=kt.useState(50),t=Math.round(3e3*Math.pow(100,o/100)/1e3)*1e3,n=t<=3e3?Xf[0]:t<=3e4?Xf[1]:Xf[2],r=a=>{a.preventDefault(),Ed("#start")};return w.jsxs("section",{className:"pricing",id:"pricing",children:[w.jsx(rc,{badge:"pricing",title:["You pay for runs, not ",w.jsx("em",{children:"for seats"},"s"),"."],side:"Invite the whole company on any plan. Nobody should ask permission to automate their own job."}),w.jsxs("div",{className:"wrap",children:[w.jsxs(Un,{className:"card estimate",children:[w.jsxs("div",{className:"est-l",children:[w.jsx("span",{className:"mono cap",children:"estimate"}),w.jsx("h3",{children:"How many runs do you expect a month?"}),w.jsxs("div",{className:"slider",style:{"--v":`${o}%`},children:[w.jsx("input",{type:"range",min:"0",max:"100",step:"1",value:o,onChange:a=>e(+a.target.value),"aria-label":"Runs per month"}),w.jsx("span",{className:"sl-fill"}),w.jsx("span",{className:"sl-knob"})]}),w.jsxs("div",{className:"sl-ticks mono",children:[w.jsx("span",{className:o<25?"on":"",children:"3,000"}),w.jsx("span",{className:o>=25&&o<75?"on":"",children:"30,000"}),w.jsx("span",{className:o>=75?"on":"",children:"300,000"})]})]}),w.jsxs("div",{className:"est-r",children:[w.jsx("span",{className:"mono cap",children:"your plan"}),w.jsx("b",{className:"est-plan",children:n.name}),w.jsxs("p",{className:"est-price",children:[w.jsxs("span",{children:["$",n.price]}),w.jsx("em",{className:"mono",children:"a month"})]}),w.jsxs("span",{className:"mono cap est-inc",children:[t.toLocaleString("en-US")," runs included"]}),w.jsx("a",{href:"#start",className:"btn btn-lime btn-block glow",onClick:r,children:"Start free"})]})]}),w.jsx("div",{className:"plans",children:Xf.map((a,l)=>w.jsxs(Un,{className:`card plan ${a.pick?"pick":""} ${n.name===a.name?"current":""}`,delay:.08*l,children:[w.jsxs("div",{className:"plan-top",children:[w.jsx("span",{className:"plan-name",children:a.name}),a.pick&&w.jsx("span",{className:"mono pick-chip",children:"most picked"})]}),w.jsxs("span",{className:"plan-price",children:["$",a.price]}),w.jsx("span",{className:"mono cap",children:"a month"}),w.jsx("ul",{children:a.feats.map(c=>w.jsxs("li",{children:[w.jsx(pN,{})," ",c]},c))}),w.jsx("a",{href:"#start",className:`btn btn-block ${a.pick?"btn-lime":"btn-dark"}`,onClick:r,children:a.cta})]},a.name))})]})]})}function gN(){const[o,e]=kt.useState(""),[t,n]=kt.useState(!1),r=a=>{a.preventDefault(),/^\S+@\S+\.\S+$/.test(o)&&n(!0)};return w.jsx("section",{className:"final",id:"start",children:w.jsxs("div",{className:"wrap final-grid",children:[w.jsxs(Un,{className:"card brand-card",children:[w.jsxs("div",{className:"bc-brand",children:[w.jsx(Dd,{size:22}),w.jsx("span",{children:"Flowline"})]}),w.jsx(hl,{className:"bc-chev"}),w.jsx("p",{className:"bc-line",children:"Automation for the work that lives between your tools."}),w.jsxs("div",{className:"bc-foot",children:[w.jsx("span",{className:"mono",children:"stay in touch"}),w.jsx("div",{className:"socials",children:["in","x","gh","dc"].map(a=>w.jsx("a",{href:"#start",className:"mono","aria-label":a,children:a},a))})]})]}),w.jsxs(Un,{className:"cta-card",delay:.1,children:[w.jsx("span",{className:"mono",children:"what now"}),w.jsx(wd,{as:"h2",className:"cta-title",step:.06,children:["Pick the task you ",w.jsx("em",{children:"hate"},"h")," most."]}),w.jsx("p",{children:"Bring one job nobody enjoys doing by hand. If Flowline cannot run it by the end of the trial, we will tell you so."}),w.jsx("form",{className:"cta-form",onSubmit:r,children:t?w.jsx("span",{className:"cta-done",children:"You are in. Check your inbox for the next step."}):w.jsxs(w.Fragment,{children:[w.jsx("input",{type:"email",required:!0,placeholder:"Work email",value:o,onChange:a=>e(a.target.value),"aria-label":"Work email"}),w.jsx("button",{type:"submit",children:"Start free"})]})})]})]})})}function _N(){const o=[["product",["Canvas","Apps","Run history","Pricing"]],["learn",["Docs","Templates","Changelog","Status"]],["company",["About","Careers","Security","Contact"]],["legal",["Privacy","Terms","Cookies"]]];return w.jsx("footer",{className:"footer",children:w.jsxs("div",{className:"wrap",children:[w.jsxs("div",{className:"ft-status mono",children:[w.jsxs("span",{children:[w.jsx("i",{className:"dot-l"})," all systems normal"]}),w.jsxs("span",{children:[w.jsx("i",{className:"dot-l"})," 99% pass on the first attempt"]}),w.jsxs("span",{children:[w.jsx("i",{className:"dot-l"})," three regions, no cross border hops"]})]}),w.jsxs("div",{className:"ft-main",children:[w.jsxs("div",{className:"ft-brand",children:[w.jsxs("div",{className:"bc-brand",children:[w.jsx(Dd,{size:20}),w.jsx("span",{children:"Flowline Labs"})]}),w.jsx("p",{children:"Independent, profitable, and boring on purpose since 2024."}),w.jsx("span",{className:"mono cap",children:"SOC 2 Type II / audit log / data residency"})]}),w.jsx("div",{className:"ft-cols",children:o.map(([e,t])=>w.jsxs("div",{children:[w.jsx("span",{className:"mono cap",children:e}),t.map(n=>w.jsx("a",{href:"#top",children:n},n))]},e))})]}),w.jsxs("div",{className:"ft-bottom mono",children:[w.jsx("span",{children:"2026, all rights reserved"}),w.jsx("span",{children:"built in Lisbon and Kraków"})]})]})})}hr.registerPlugin(Mt);function vN(){const o=kt.useRef(null);return kt.useEffect(()=>{const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches;Mt.config({ignoreMobileResize:!0});const t=new OE({lerp:e?1:.1,smoothWheel:!e,wheelMultiplier:.95});Ry(t),window.__lenis=t,t.on("scroll",Mt.update);const n=OP(o.current,{getScroll:()=>t.animatedScroll}),r=(f,h)=>{t.raf(f*1e3),n.render(performance.now())};hr.ticker.add(r),hr.ticker.lagSmoothing(0);const a=()=>window.dispatchEvent(new Event("fiber-rebuild"));Mt.addEventListener("refresh",a);const l=setTimeout(()=>Mt.refresh(),400);document.fonts&&document.fonts.ready.then(()=>Mt.refresh());const c=new IntersectionObserver(f=>f.forEach(h=>h.target.toggleAttribute("data-off",!h.isIntersecting)),{rootMargin:"120px 0px"});return document.querySelectorAll("main section, .footer").forEach(f=>c.observe(f)),()=>{clearTimeout(l),c.disconnect(),Mt.removeEventListener("refresh",a),n.stop(),hr.ticker.remove(r),t.destroy(),Ry(null)}},[]),w.jsxs(w.Fragment,{children:[w.jsx("canvas",{ref:o,className:"fiber","aria-hidden":"true"}),w.jsx("div",{className:"grain","aria-hidden":"true"}),w.jsx(BP,{}),w.jsx(HP,{}),w.jsxs("main",{children:[w.jsx(XP,{}),w.jsx(YP,{}),w.jsxs("div",{id:"frost",className:"frost",children:[w.jsx(ZP,{}),w.jsx(JP,{}),w.jsx(nN,{}),w.jsx(uN,{}),w.jsx(hN,{})]}),w.jsx(mN,{}),w.jsx(gN,{})]}),w.jsx(_N,{})]})}CE.createRoot(document.getElementById("root")).render(w.jsx(vN,{}));
