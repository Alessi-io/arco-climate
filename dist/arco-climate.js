var mt=globalThis,ht=mt.ShadowRoot&&(mt.ShadyCSS===void 0||mt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Nt=Symbol(),se=new WeakMap,J=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==Nt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ht&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=se.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&se.set(t,e))}return e}toString(){return this.cssText}},ft=n=>new J(typeof n=="string"?n:n+"",void 0,Nt),N=(n,...e)=>{let t=n.length===1?n[0]:e.reduce((i,o,r)=>i+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+n[r+1],n[0]);return new J(t,n,Nt)},ae=(n,e)=>{if(ht)n.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),o=mt.litNonce;o!==void 0&&i.setAttribute("nonce",o),i.textContent=t.cssText,n.appendChild(i)}},Ht=ht?n=>n:n=>n instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return ft(t)})(n):n;var{is:Ze,defineProperty:Qe,getOwnPropertyDescriptor:ti,getOwnPropertyNames:ei,getOwnPropertySymbols:ii,getPrototypeOf:oi}=Object,gt=globalThis,le=gt.trustedTypes,ni=le?le.emptyScript:"",ri=gt.reactiveElementPolyfillSupport,X=(n,e)=>n,Dt={toAttribute(n,e){switch(e){case Boolean:n=n?ni:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,e){let t=n;switch(e){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},de=(n,e)=>!Ze(n,e),ce={attribute:!0,type:String,converter:Dt,reflect:!1,useDefault:!1,hasChanged:de};Symbol.metadata??=Symbol("metadata"),gt.litPropertyMetadata??=new WeakMap;var R=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ce){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),o=this.getPropertyDescriptor(e,i,t);o!==void 0&&Qe(this.prototype,e,o)}}static getPropertyDescriptor(e,t,i){let{get:o,set:r}=ti(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:o,set(s){let a=o?.call(this);r?.call(this,s),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ce}static _$Ei(){if(this.hasOwnProperty(X("elementProperties")))return;let e=oi(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(X("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(X("properties"))){let t=this.properties,i=[...ei(t),...ii(t)];for(let o of i)this.createProperty(o,t[o])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,o]of t)this.elementProperties.set(i,o)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let o=this._$Eu(t,i);o!==void 0&&this._$Eh.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let o of i)t.unshift(Ht(o))}else e!==void 0&&t.push(Ht(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ae(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,i);if(o!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:Dt).toAttribute(t,i.type);this._$Em=e,r==null?this.removeAttribute(o):this.setAttribute(o,r),this._$Em=null}}_$AK(e,t){let i=this.constructor,o=i._$Eh.get(e);if(o!==void 0&&this._$Em!==o){let r=i.getPropertyOptions(o),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Dt;this._$Em=o;let a=s.fromAttribute(t,r.type);this[o]=a??this._$Ej?.get(o)??a,this._$Em=null}}requestUpdate(e,t,i,o=!1,r){if(e!==void 0){let s=this.constructor;if(o===!1&&(r=this[e]),i??=s.getPropertyOptions(e),!((i.hasChanged??de)(r,t)||i.useDefault&&i.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:o,wrapped:r},s){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),r!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),o===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,r]of this._$Ep)this[o]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[o,r]of i){let{wrapped:s}=r,a=this[o];s!==!0||this._$AL.has(o)||a===void 0||this.C(o,void 0,r,a)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[X("elementProperties")]=new Map,R[X("finalized")]=new Map,ri?.({ReactiveElement:R}),(gt.reactiveElementVersions??=[]).push("2.1.2");var Ft=globalThis,ue=n=>n,_t=Ft.trustedTypes,pe=_t?_t.createPolicy("lit-html",{createHTML:n=>n}):void 0,It="$lit$",T=`lit$${Math.random().toFixed(9).slice(2)}$`,Vt="?"+T,si=`<${Vt}>`,U=document,Q=()=>U.createComment(""),tt=n=>n===null||typeof n!="object"&&typeof n!="function",jt=Array.isArray,be=n=>jt(n)||typeof n?.[Symbol.iterator]=="function",Ut=`[ 	
\f\r]`,Z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,me=/-->/g,he=/>/g,H=RegExp(`>|${Ut}(?:([^\\s"'>=/]+)(${Ut}*=${Ut}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),fe=/'/g,ge=/"/g,ye=/^(?:script|style|textarea|title)$/i,qt=n=>(e,...t)=>({_$litType$:n,strings:e,values:t}),h=qt(1),wt=qt(2),zi=qt(3),z=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),_e=new WeakMap,D=U.createTreeWalker(U,129);function ve(n,e){if(!jt(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return pe!==void 0?pe.createHTML(e):e}var $e=(n,e)=>{let t=n.length-1,i=[],o,r=e===2?"<svg>":e===3?"<math>":"",s=Z;for(let a=0;a<t;a++){let l=n[a],d,c,p=-1,m=0;for(;m<l.length&&(s.lastIndex=m,c=s.exec(l),c!==null);)m=s.lastIndex,s===Z?c[1]==="!--"?s=me:c[1]!==void 0?s=he:c[2]!==void 0?(ye.test(c[2])&&(o=RegExp("</"+c[2],"g")),s=H):c[3]!==void 0&&(s=H):s===H?c[0]===">"?(s=o??Z,p=-1):c[1]===void 0?p=-2:(p=s.lastIndex-c[2].length,d=c[1],s=c[3]===void 0?H:c[3]==='"'?ge:fe):s===ge||s===fe?s=H:s===me||s===he?s=Z:(s=H,o=void 0);let g=s===H&&n[a+1].startsWith("/>")?" ":"";r+=s===Z?l+si:p>=0?(i.push(d),l.slice(0,p)+It+l.slice(p)+T+g):l+T+(p===-2?a:g)}return[ve(n,r+(n[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},et=class n{constructor({strings:e,_$litType$:t},i){let o;this.parts=[];let r=0,s=0,a=e.length-1,l=this.parts,[d,c]=$e(e,t);if(this.el=n.createElement(d,i),D.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(o=D.nextNode())!==null&&l.length<a;){if(o.nodeType===1){if(o.hasAttributes())for(let p of o.getAttributeNames())if(p.endsWith(It)){let m=c[s++],g=o.getAttribute(p).split(T),b=/([.?@])?(.*)/.exec(m);l.push({type:1,index:r,name:b[2],strings:g,ctor:b[1]==="."?yt:b[1]==="?"?vt:b[1]==="@"?$t:I}),o.removeAttribute(p)}else p.startsWith(T)&&(l.push({type:6,index:r}),o.removeAttribute(p));if(ye.test(o.tagName)){let p=o.textContent.split(T),m=p.length-1;if(m>0){o.textContent=_t?_t.emptyScript:"";for(let g=0;g<m;g++)o.append(p[g],Q()),D.nextNode(),l.push({type:2,index:++r});o.append(p[m],Q())}}}else if(o.nodeType===8)if(o.data===Vt)l.push({type:2,index:r});else{let p=-1;for(;(p=o.data.indexOf(T,p+1))!==-1;)l.push({type:7,index:r}),p+=T.length-1}r++}}static createElement(e,t){let i=U.createElement("template");return i.innerHTML=e,i}};function F(n,e,t=n,i){if(e===z)return e;let o=i!==void 0?t._$Co?.[i]:t._$Cl,r=tt(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),r===void 0?o=void 0:(o=new r(n),o._$AT(n,t,i)),i!==void 0?(t._$Co??=[])[i]=o:t._$Cl=o),o!==void 0&&(e=F(n,o._$AS(n,e.values),o,i)),e}var bt=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,o=(e?.creationScope??U).importNode(t,!0);D.currentNode=o;let r=D.nextNode(),s=0,a=0,l=i[0];for(;l!==void 0;){if(s===l.index){let d;l.type===2?d=new q(r,r.nextSibling,this,e):l.type===1?d=new l.ctor(r,l.name,l.strings,this,e):l.type===6&&(d=new xt(r,this,e)),this._$AV.push(d),l=i[++a]}s!==l?.index&&(r=D.nextNode(),s++)}return D.currentNode=U,o}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},q=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,o){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=F(this,e,t),tt(e)?e===f||e==null||e===""?(this._$AH!==f&&this._$AR(),this._$AH=f):e!==this._$AH&&e!==z&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):be(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==f&&tt(this._$AH)?this._$AA.nextSibling.data=e:this.T(U.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,o=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=et.createElement(ve(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===o)this._$AH.p(t);else{let r=new bt(o,this),s=r.u(this.options);r.p(t),this.T(s),this._$AH=r}}_$AC(e){let t=_e.get(e.strings);return t===void 0&&_e.set(e.strings,t=new et(e)),t}k(e){jt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,o=0;for(let r of e)o===t.length?t.push(i=new n(this.O(Q()),this.O(Q()),this,this.options)):i=t[o],i._$AI(r),o++;o<t.length&&(this._$AR(i&&i._$AB.nextSibling,o),t.length=o)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=ue(e).nextSibling;ue(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},I=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,o,r){this.type=1,this._$AH=f,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=f}_$AI(e,t=this,i,o){let r=this.strings,s=!1;if(r===void 0)e=F(this,e,t,0),s=!tt(e)||e!==this._$AH&&e!==z,s&&(this._$AH=e);else{let a=e,l,d;for(e=r[0],l=0;l<r.length-1;l++)d=F(this,a[i+l],t,l),d===z&&(d=this._$AH[l]),s||=!tt(d)||d!==this._$AH[l],d===f?e=f:e!==f&&(e+=(d??"")+r[l+1]),this._$AH[l]=d}s&&!o&&this.j(e)}j(e){e===f?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},yt=class extends I{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===f?void 0:e}},vt=class extends I{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==f)}},$t=class extends I{constructor(e,t,i,o,r){super(e,t,i,o,r),this.type=5}_$AI(e,t=this){if((e=F(this,e,t,0)??f)===z)return;let i=this._$AH,o=e===f&&i!==f||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,r=e!==f&&(i===f||o);o&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},xt=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){F(this,e)}},xe={M:It,P:T,A:Vt,C:1,L:$e,R:bt,D:be,V:F,I:q,H:I,N:vt,U:$t,B:yt,F:xt},ai=Ft.litHtmlPolyfillSupport;ai?.(et,q),(Ft.litHtmlVersions??=[]).push("3.3.3");var we=(n,e,t)=>{let i=t?.renderBefore??e,o=i._$litPart$;if(o===void 0){let r=t?.renderBefore??null;i._$litPart$=o=new q(e.insertBefore(Q(),r),r,void 0,t??{})}return o._$AI(n),o};var Kt=globalThis,x=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=we(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return z}};x._$litElement$=!0,x.finalized=!0,Kt.litElementHydrateSupport?.({LitElement:x});var li=Kt.litElementPolyfillSupport;li?.({LitElement:x});(Kt.litElementVersions??=[]).push("4.2.2");var Ce={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ct=n=>(...e)=>({_$litDirective$:n,values:e}),K=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var Ee="important",ci=" !"+Ee,V=Ct(class extends K{constructor(n){if(super(n),n.type!==Ce.ATTRIBUTE||n.name!=="style"||n.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(n){return Object.keys(n).reduce((e,t)=>{let i=n[t];return i==null?e:e+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`},"")}update(n,[e]){let{style:t}=n.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let i of this.ft)e[i]==null&&(this.ft.delete(i),i.includes("-")?t.removeProperty(i):t[i]=null);for(let i in e){let o=e[i];if(o!=null){this.ft.add(i);let r=typeof o=="string"&&o.endsWith(ci);i.includes("-")||r?t.setProperty(i,r?o.slice(0,-11):o,r?Ee:""):t[i]=o}}return z}});function W(n,e,t,i){let o=new CustomEvent(e,{detail:t,bubbles:i?.bubbles??!0,composed:i?.composed??!0});return n.dispatchEvent(o),o}function Wt(n,e,t,i){if(!t||t.action==="none")return;let o=t.entity??i;switch(t.action){case"more-info":o&&W(n,"hass-more-info",{entityId:o});break;case"toggle":o&&e.callService("homeassistant","toggle",{entity_id:o});break;case"navigate":t.navigation_path&&(history.pushState(null,"",t.navigation_path),W(window,"location-changed",{replace:!1}));break;case"url":t.url_path&&window.open(t.url_path,"_blank","noopener");break;case"perform-action":case"call-service":{let r=t.perform_action??t.service;if(!r||!r.includes("."))break;let[s,a]=r.split(".",2);e.callService(s,a,t.data??t.service_data??{},t.target);break}}}var di=500,Gt=new WeakMap;function Ae(n,e){let t={held:!1,timer:void 0};Gt.set(n,t),e&&(t.timer=window.setTimeout(()=>{t.held=!0,e()},di))}function Et(n){let e=Gt.get(n);e?.timer&&window.clearTimeout(e.timer)}function Se(n){let e=Gt.get(n);return e?.held?(e.held=!1,!0):!1}var ke=n=>Math.round(n*1e3)/1e3;function At(n,e=39.55){let t=n*Math.PI/180;return{x:ke(50+e*Math.sin(t)),y:ke(50-e*Math.cos(t))}}function Re(n,e,t=39.55){let i=At(n,t),o=At(e,t),r=Math.abs(e-n)>180?1:0,s=e>=n?1:0;return`M ${i.x} ${i.y} A ${t} ${t} 0 ${r} ${s} ${o.x} ${o.y}`}function Te(n,e,t,i){let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return-i/2+o*i}var ui=.5;function ze({min:n,max:e,sweep:t,current:i,targets:o=[],full:r=!1}){let s=-t/2,a=t/2,l={track:Re(s,a),targets:[]},d=i===void 0?void 0:Te(i,n,e,t);d!==void 0&&(l.current=At(d));let c=o.map(g=>Te(g,n,e,t));l.targets=c.map(g=>At(g));let p,m;return c.length===1&&d!==void 0?(p=d,m=c[0]):c.length===2&&(p=Math.min(c[0],c[1]),m=Math.max(c[0],c[1])),r?l.fill=l.track:p!==void 0&&m!==void 0&&Math.abs(m-p)>=ui&&(l.fill=Re(Math.min(p,m),Math.max(p,m))),l}var kt=["background","disc","track","dot","target_dot","text","button","button_text"],ot={background:"#00000000",disc:"#0a0a0d",track:"#252529",dot:"#ffffff",target_dot:"#ffffff",text:"#ffffff",button:"#34343a",button_text:"#ffffff"},nt={background:"bg",disc:"disc",track:"track",dot:"dot",target_dot:"target-dot",text:"text",button:"pill",button_text:"pill-text"},G=["top_left","top_right","bottom_right","bottom_left"],pi={width:64,height:48,font_size:17,icon_size:24,gap:6,radius:{top_left:100,top_right:100,bottom_right:100,bottom_left:100},explicit:{radius:{}}},mi=29,St=35,L={enabled:!0,size:56,opacity:80},hi=300;function E(n){return`${Math.round(n/hi*100*1e4)/1e4}cqw`}function w(n){return typeof n=="number"?n:typeof n=="string"&&n.trim()!==""?Number(n):NaN}function M(n,e,t){return Math.min(t,Math.max(e,n))}var P=(n,e)=>{let t=w(n);return Number.isFinite(t)&&t>0?t:e},Me=(n,e)=>{let t=w(n);return Number.isFinite(t)&&t>=0?t:e};function k(n){if(Array.isArray(n)){if(n.length<3)return;let[o,r,s]=n.slice(0,3).map(w);if(![o,r,s].every(Number.isFinite))return;let a=n.length>=4&&Number.isFinite(w(n[3]))?M(w(n[3]),0,1):1;return{r:M(Math.round(o),0,255),g:M(Math.round(r),0,255),b:M(Math.round(s),0,255),a}}if(typeof n!="string")return;let e=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(n.trim());if(!e)return;let t=e[1];t.length<=4&&(t=t.replace(/./g,o=>o+o));let i=parseInt(t.slice(0,6),16);return{r:i>>16&255,g:i>>8&255,b:i&255,a:t.length===8?parseInt(t.slice(6),16)/255:1}}function C({r:n,g:e,b:t,a:i}){let o=s=>M(Math.round(s),0,255).toString(16).padStart(2,"0"),r=Math.round(M(i,0,1)*255);return`#${o(n)}${o(e)}${o(t)}${r>=255?"":o(r)}`}function Yt(n){let e=k(n);return e?C(e):void 0}function Jt(n,e){let t=k(n),i=k(e);return!t||!i?n===e:C(t)===C(i)}function O(n,e){let t=k(n);return t?C(t):typeof n=="string"&&n.trim()!==""?n.trim():e}function Xt(n){if(typeof n=="number"||typeof n=="string"&&n.trim()!==""){let t=w(n);return Number.isFinite(t)?Object.fromEntries(G.map(i=>[i,M(t,0,100)])):{}}let e={};if(n&&typeof n=="object")for(let t of G){let i=w(n[t]);Number.isFinite(i)&&(e[t]=M(i,0,100))}return e}function Zt(n,e){return{...e,...Xt(n)}}var fi=n=>Number.isFinite(w(n))&&w(n)>0;function Rt(n){let e=pi;return{width:P(n.button_width,e.width),height:P(n.button_height,e.height),font_size:P(n.button_font_size,e.font_size),icon_size:P(n.button_icon_size,e.icon_size),gap:Me(n.button_gap,e.gap),radius:Zt(n.button_radius,e.radius),explicit:{...fi(n.button_icon_size)?{icon_size:w(n.button_icon_size)}:{},radius:Xt(n.button_radius)}}}function Qt(n,e){if(!e)return n;let t=n.explicit.radius,i={};e.index>0&&Object.assign(i,{top_left:St,bottom_left:St}),e.index<e.count-1&&Object.assign(i,{top_right:St,bottom_right:St});let o={...n.radius};for(let s of G)i[s]!==void 0&&t[s]===void 0&&(o[s]=i[s]);let r=e.step&&n.explicit.icon_size===void 0?mi:n.icon_size;return{...n,radius:o,icon_size:r}}function Pe(n,e,t){let i=Qt(n,t),o=P(e?.width,i.width),r=P(e?.height,i.height),s=Zt(e?.radius,i.radius),a=Math.min(o,r)/2,l=Object.fromEntries(G.map(d=>[d,s[d]/100*a]));return{width:o,height:r,font_size:P(e?.font_size,i.font_size),icon_size:P(e?.icon_size,i.icon_size),radius:l,background:e?.background!==void 0&&O(e.background,"")||void 0,color:e?.color!==void 0&&O(e.color,"")||void 0}}var it=["width","height","font_size","icon_size"];function rt(n,e,t,i){let o=n??{},r={};for(let a of it)r[a]=P(o[e+a],t[a]);i&&(r.gap=Me(o[`${e}gap`],t.gap));let s=Zt(o[`${e}radius`],t.radius);for(let a of G)r[`radius_${a}`]=s[a];return r}function te(n,e,t,i,o){let r={...n},s=o?[...it,"gap"]:[...it];for(let l of s){if(t[l]===i[l])continue;let d=w(t[l]);Number.isFinite(d)&&(l==="gap"?d>=0:d>0)?r[e+l]=d:delete r[e+l]}let a={...Xt(r[`${e}radius`])};for(let l of G){let d=`radius_${l}`;if(t[d]===i[d])continue;let c=w(t[d]);Number.isFinite(c)?a[l]=M(c,0,100):delete a[l]}return Object.keys(a).length?r[`${e}radius`]=a:delete r[`${e}radius`],r}function ee(n,e,t,i=!1){let o={...n};for(let r of[...it,"radius",...t?["gap"]:[]])delete o[e+r];return i&&(delete o.background,delete o.color),o}function Tt(n,e,t){if(!n)return!1;let i=[...it,"gap","radius"].map(o=>e+o);return t&&i.push("background","color"),i.some(o=>n[o]!==void 0)}var B=n=>ft(`var(--cac-${nt[n]}, var(--arco-climate-card-${nt[n]}, ${ot[n]}))`),Oe=N`
  :host {
    display: block;
    height: 100%;
  }

  ha-card {
    display: block;
    height: 100%;
    box-sizing: border-box;
    background: ${B("background")};
    box-shadow: none;
    border: none;
    overflow: visible;
    --ha-card-background: transparent;
    --ha-card-box-shadow: none;
    --ha-card-border-width: 0px;
  }

  /* ---------- free resizing ----------
     .outer  = the space the dashboard gives to the card (auto height in masonry,
               fixed in a sections-view cell / panel);
     .box    = largest square-ish area that fits in it (width 100 %, height = width,
               but never more than the available height);
     .wrap   = the circle: the biggest square inside .box (optionally smaller). */
  .outer {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .box {
    container-type: size;
    box-sizing: border-box;
    width: 100%;
    max-width: var(--cac-max, none);
    aspect-ratio: 1 / 1;
    max-height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .wrap {
    position: relative;
    flex: none;
    width: calc(min(100cqw, 100cqh) * var(--cac-scale, 1));
    aspect-ratio: 1 / 1;
    container-type: inline-size;
    color: ${B("text")};
    font-family: var(--primary-font-family, Roboto, 'Helvetica Neue', Arial, sans-serif);
    -webkit-tap-highlight-color: transparent;
    user-select: none;
  }

  /* ---------- glow (static, same color as the current mode) ---------- */
  .glow {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    pointer-events: none;
  }

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .disc {
    fill: ${B("disc")};
  }
  .track,
  .fill {
    fill: none;
    stroke-width: 6.25;
    stroke-linecap: round;
  }
  .track {
    stroke: ${B("track")};
  }
  .dot {
    fill: ${B("dot")};
  }
  .tdot {
    fill: ${B("target_dot")};
  }

  /* ---------- temperature ---------- */
  .center {
    --fs: calc(var(--cac-fs) / 300 * 100cqw);
    position: absolute;
    left: 50%;
    top: 46.3%;
    transform: translate(-50%, -50%);
    font-size: var(--fs);
    font-weight: 500;
    line-height: 1;
    white-space: nowrap;
    color: ${B("text")};
    cursor: pointer;
    outline: none;
  }
  .int {
    position: relative;
    display: inline-block;
    letter-spacing: -0.01em;
  }
  .dec {
    position: absolute;
    left: 100%;
    margin-left: calc(var(--fs) * 0.012);
    font-size: calc(var(--fs) * 0.325);
    line-height: 1;
  }
  .dec.top {
    top: calc(var(--fs) * 0.1);
  }
  .dec.bottom {
    bottom: calc(var(--fs) * 0.107);
  }

  /* ---------- pills ----------
     size, font, icon, corners and colors come from inline styles
     (card-level defaults + per-pill overrides). */
  .pills {
    position: absolute;
    left: 50%;
    bottom: 13%;
    transform: translateX(-50%);
    max-width: 92%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .pill {
    appearance: none;
    flex: 0 1 auto;
    min-width: 0;
    box-sizing: border-box;
    margin: 0;
    padding: 0 0.4em;
    border: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: calc(var(--cac-icon) * 0.35);
    overflow: hidden;
    background-color: ${B("button")};
    color: ${B("button_text")};
    font: inherit;
    font-size: inherit;
    font-weight: 500;
    line-height: 1;
    cursor: pointer;
    transition: background-image 0.15s;
  }
  .pill:hover {
    background-image: linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.1));
  }
  .pill:active {
    background-image: linear-gradient(rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.18));
  }
  .pill:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 2px;
  }
  .pill[disabled] {
    opacity: 0.4;
    cursor: default;
    background-image: none;
  }
  .pill ha-icon {
    --mdc-icon-size: var(--cac-icon);
    display: flex;
    flex: none;
    width: var(--cac-icon);
    height: var(--cac-icon);
  }
  .pill .label {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .empty {
    padding: 24px 16px;
    text-align: center;
    color: var(--secondary-text-color, #9b9b9b);
    font-family: var(--primary-font-family, Roboto, sans-serif);
  }
`;var zt={"card.name":"Arco Climate","card.description":"One thermostat gauge for all your climate entities, with per-mode customizable pills.","card.empty":"Add at least one climate entity in the card editor.","card.no_value":"--","card.more_info":"Show details","card.step_down":"Decrease","card.step_up":"Increase","editor.entities":"Climate entities (priority order)","editor.entities_help":"When multiple devices are on at the same time, the higher one is displayed.","editor.add_entity":"Add a climate entity","editor.priority":"Priority","editor.move_up":"Move up","editor.move_down":"Move down","editor.remove":"Remove","editor.expand":"Options","editor.buttons_default":"default (\u2212 / +)","editor.buttons_none":"no buttons","editor.buttons_count":"{n} button(s)","editor.add_button":"Add button","editor.customize":"Customize","editor.reset_default":"Reset to default","editor.pill":"Button {n}","editor.no_entities":"No entities yet. Add one below.","editor.modes_title":"Modes","editor.section.scale":"Arc and scale","editor.scale_mode":"Arc limits","editor.scale_mode.global":"One min / max for the whole card","editor.scale_mode.per_mode":"Different min / max for each mode of each device","editor.mode_scale":"Arc limits for this mode","editor.mode_scale_help":'Empty = the card-level min / max set in "Scale".',"editor.scale_use_global":"Use the card-level limits","editor.section.number":"Ambient temperature","editor.section.behavior":"Behavior","editor.section.colors":"Styles and colors","editor.sensor":"Temperature sensor","editor.sensor_help":"Source of the current temperature. Leave empty to use the active entity.","editor.temperature_entity":"Temperature entity","editor.temperature_attribute":"Attribute (empty = state)","editor.section.size":"Size and space","editor.section.glow":"Glow","editor.section.buttons":"Buttons style","editor.max_size":"Maximum size (0 = fill the available space)","editor.padding":"Empty space around the card","editor.glow":"Show the colored glow behind the card","editor.glow_size":"Glow size","editor.glow_opacity":"Glow opacity","editor.customized":"customized","editor.restore_default":"Restore default","editor.restore_all_colors":"Restore all default colors","editor.opacity":"Opacity","editor.inherit":"Use the general style","editor.inherit_all":"Use the general style for everything","editor.pill_style":"Buttons style (size, corners, colors)","editor.pill_style_help":"What you change here overrides the general buttons style.","editor.style_help":"Sizes are in px for a 300 px wide card and scale with the card.","editor.colors_help":"Pick the color and its transparency.","editor.colors_components":"Card components:","editor.colors_modes":"Mode colors","editor.color.background":"Card background","editor.color.disc":"Main circle","editor.color.track":"Arc background","editor.color.dot":"Ambient temperature dot","editor.color.target_dot":"Target temperature dot","editor.color.text":"Temperature text","editor.color.button":"Button background","editor.color.button_text":"Button text and icon","editor.style.width":"Width (grows if the content needs it)","editor.style.height":"Height","editor.style.font_size":"Font size","editor.style.icon_size":"Icon size","editor.style.gap":"Gap between buttons","editor.style.radius_top_left":"Top-left corner","editor.style.radius_top_right":"Top-right corner","editor.style.radius_bottom_left":"Bottom-left corner","editor.style.radius_bottom_right":"Bottom-right corner","editor.min":"Min (\xB0)","editor.max":"Max (\xB0)","editor.arc_angle":"Arc size","editor.font_size":"Font size","editor.decimals":"Decimals shown","editor.decimals_position":"Decimals position","editor.active_when":'A device counts as "on" when:',"editor.active_when.mode":'its mode is not "off"',"editor.active_when.action":"it is actually heating/cooling (hvac_action)","editor.target_modes":"Modes with a setpoint (second dot):","editor.top":"Top","editor.bottom":"Bottom","editor.type":"Type","editor.type.setpoint_down":"Setpoint \u2212","editor.type.setpoint_up":"Setpoint +","editor.type.custom":"Custom (icon / sensor / action)","editor.icon":"Icon","editor.text":"Text","editor.entity":"Entity","editor.attribute":"Attribute (empty = state)","editor.unit":"Unit","editor.show_state":"Show the value","editor.tap_action":"Tap action","editor.hold_action":"Hold action","editor.step":"Step (\xB0)","editor.target":"Setpoint to change","editor.target.both":"Both (default)","editor.target.low":"Low","editor.target.high":"High","mode.off":"Off","mode.heat":"Heat","mode.cool":"Cool","mode.heat_cool":"Heat / Cool","mode.auto":"Auto","mode.dry":"Dry","mode.fan_only":"Fan only"},Be={"card.name":"Arco Climate","card.description":"Un unico termostato ad arco per tutti i tuoi dispositivi climate, con pillole personalizzabili per ogni modalit\xE0.","card.empty":"Aggiungi almeno un'entit\xE0 climate dall'editor della card.","card.no_value":"--","card.more_info":"Mostra dettagli","card.step_down":"Diminuisci","card.step_up":"Aumenta","editor.entities":"Dispositivi climate (in ordine di priorit\xE0)","editor.entities_help":"Se pi\xF9 dispositivi sono accesi contemporaneamente, viene visualiizato il primo della lista.","editor.add_entity":"Aggiungi un dispositivo climate","editor.priority":"Priorit\xE0","editor.move_up":"Sposta su","editor.move_down":"Sposta gi\xF9","editor.remove":"Rimuovi","editor.expand":"Opzioni","editor.buttons_default":"predefiniti (\u2212 / +)","editor.buttons_none":"nessuna pulsante","editor.buttons_count":"{n} pulsante/i","editor.add_button":"Aggiungi pulsante","editor.customize":"Personalizza","editor.reset_default":"Ripristina predefiniti","editor.pill":"Pulsante {n}","editor.no_entities":"Nessun dispositivo. Aggiungine uno qui sotto.","editor.modes_title":"Modalit\xE0","editor.section.scale":"Arco e scala","editor.scale_mode":"Limiti dell'arco","editor.scale_mode.global":"Un solo minimo / massimo per tutta la card","editor.scale_mode.per_mode":"Minimo / massimo diversi per ogni modalit\xE0 di ogni dispositivo","editor.mode_scale":"Limiti dell'arco per questa modalit\xE0","editor.mode_scale_help":'Vuoto = minimo / massimo della card impostati in "Scala".',"editor.scale_use_global":"Usa i limiti della card","editor.section.number":"Temperatura ambiente","editor.section.behavior":"Comportamento","editor.section.colors":"Stile e colori","editor.sensor":"Sensore temperatura","editor.sensor_help":"Sensore di temperatura generale. Se lasciato vuoto usa l'entit\xE0 attiva.","editor.temperature_entity":"Sensore di temperatura","editor.temperature_attribute":"Attributo (vuoto = stato)","editor.section.size":"Dimensioni","editor.section.glow":"Glow","editor.section.buttons":"Stile dei pulsanti","editor.max_size":"Dimensione massima ( 0 = riempi lo spazio disponibile)","editor.padding":"Spazio vuoto intorno al termostato","editor.glow":"Mostra il glow dietro al termostato","editor.glow_size":"Dimensione del glow","editor.glow_opacity":"Opacit\xE0 del glow","editor.customized":"personalizzato","editor.restore_default":"Ripristina predefinito","editor.restore_all_colors":"Ripristina i colori predefiniti","editor.opacity":"Opacit\xE0","editor.inherit":"Usa lo stile generale","editor.inherit_all":"Usa lo stile generale per tutto","editor.pill_style":"Stile del pulsante","editor.pill_style_help":"Ci\xF2 che modifichi qui sostituisce lo stile generale dei pulsanti.","editor.style_help":"Le misure sono in px per una card larga 300 px e scalano con la card","editor.colors_help":"Scegli colori e trasparenze","editor.colors_components":"Componenti del termostato","editor.colors_modes":"Colori delle modalit\xE0","editor.color.background":"Sfondo della card","editor.color.disc":"Cerchio","editor.color.track":"Sfondo arco","editor.color.dot":"Pallino temperatura ambiente","editor.color.target_dot":"Pallino temperatura impostata","editor.color.text":"Testo temperatura ambiente","editor.color.button":"Sfondo pulsanti","editor.color.button_text":"Testo e icone pulsanti","editor.style.width":"Larghezza (si allarga se serve)","editor.style.height":"Altezza","editor.style.font_size":"Dimensione testo","editor.style.icon_size":"Dimensione icona","editor.style.gap":"Distanza tra i pulsanti","editor.style.radius_top_left":"Angolo alto sinistra","editor.style.radius_top_right":"Angolo alto destra","editor.style.radius_bottom_left":"Angolo basso sinistra","editor.style.radius_bottom_right":"Angolo basso destra","editor.min":"Minimo","editor.max":"Massimo","editor.arc_angle":"Ampiezza dell\u2019arco","editor.font_size":"Dimensione testo","editor.decimals":"Cifre decimali","editor.decimals_position":"Posizione dei decimali","editor.active_when":'Un dispositivo \xE8 considerato "acceso" quando:',"editor.active_when.mode":'la sua modalit\xE0 \xE8 diversa da "off"',"editor.active_when.action":"sta scaldando/raffreddando (hvac_action)","editor.target_modes":"Modalit\xE0 con temperatura impostabile (secondo pallino):","editor.top":"In alto","editor.bottom":"In basso","editor.type":"Tipo","editor.type.setpoint_down":"Temperatura impostata \u2212","editor.type.setpoint_up":"Temperatura impostata +","editor.type.custom":"Personalizzata (icona / sensore / azione)","editor.icon":"Icona","editor.text":"Testo","editor.entity":"Entit\xE0","editor.attribute":"Attributo (vuoto = stato)","editor.unit":"Unit\xE0","editor.show_state":"Mostra il valore","editor.tap_action":"Azione al tocco","editor.hold_action":"Azione tocco prolungato","editor.step":"Passo (\xB0)","editor.target":"Temperatura da modificare","editor.target.both":"Entrambe (predefinito)","editor.target.low":"Minima","editor.target.high":"Massima","mode.off":"Spento","mode.heat":"Caldo","mode.cool":"Freddo","mode.heat_cool":"Caldo / Freddo","mode.auto":"Auto","mode.dry":"Deumidifica","mode.fan_only":"Ventilazione"};function Mt(n){return(n?.locale?.language??n?.language??"en").toLowerCase().startsWith("it")?"it":"en"}function u(n,e,t){let o=(Mt(n)==="it"?Be:zt)[e]??zt[e]??e;if(t)for(let[r,s]of Object.entries(t))o=o.replace(`{${r}}`,String(s));return o}function Pt(n,e){let t=n?.localize?.(`component.climate.entity_component._.state.${e}`);if(t)return t;let i=`mode.${e}`;return(Mt(n)==="it"?Be:zt)[i]??zt[i]??e}var st=["off","heat","cool","heat_cool","auto","dry","fan_only"],at=["heat","cool","auto","heat_cool"];var v={min:10,max:35,arc_angle:235,font_size:87,decimals:1,decimals_position:"top",active_when:"mode"},lt={heat:"#e86243",cool:"#3da5ff",heat_cool:"#9c7bff",auto:"#3ccf91",dry:"#f2c94c",fan_only:"#8fa3b8",off:"#6b6f78"};function _(n){return typeof n=="number"?n:typeof n=="string"&&n.trim()!==""?Number(n):NaN}function $(n){return typeof n=="number"&&Number.isFinite(n)}function Y(n,e,t){return Math.min(t,Math.max(e,n))}function gi(n){let e=String(n);return e.includes("e-")?Number(e.split("e-")[1]):e.split(".")[1]?.length??0}function Le(n,e){let t=Math.round(n/e)*e;return Number(t.toFixed(gi(e)))}function ie(n){if(n==null)return[];if(!Array.isArray(n))throw new Error('"entities" must be a list');let e=[];for(let t of n)typeof t=="string"&&t?e.push({entity:t}):t&&typeof t=="object"&&typeof t.entity=="string"&&t.entity&&e.push({...t});return e}function Ne(n,e,t){if(n.scale_mode!=="per_mode")return{min:n.min,max:n.max};let i=e?.scale?.[t],o=_(i?.min),r=_(i?.max),s=$(o)?o:n.min,a=$(r)?r:n.max;return a>s?{min:s,max:a}:{min:n.min,max:n.max}}function He(n){if(!n||typeof n!="object")throw new Error("Invalid configuration");let e=$(_(n.min))?_(n.min):v.min,t=$(_(n.max))?_(n.max):v.max;if(!(t>e))throw new Error('"max" must be greater than "min"');let i=_(n.arc_angle),o=_(n.font_size),r=_(n.decimals),s={};for(let b of st)s[b]=O(n.colors?.[b],lt[b]);let a={};for(let b of kt){let y=O(n.colors?.[b],"");y&&(a[b]=y)}let l=typeof n.temperature_entity=="string"?n.temperature_entity.trim():"",d=typeof n.temperature_attribute=="string"?n.temperature_attribute.trim():"",c=_(n.glow_size),p=_(n.glow_opacity),m=_(n.max_size),g=_(n.padding);return{entities:ie(n.entities),temperature_entity:l||void 0,temperature_attribute:l&&d?d:void 0,min:e,max:t,scale_mode:n.scale_mode==="per_mode"?"per_mode":"global",arc_angle:$(i)?Y(i,90,340):v.arc_angle,font_size:$(o)&&o>0?o:v.font_size,decimals:$(r)?Y(Math.round(r),0,2):v.decimals,decimals_position:n.decimals_position==="bottom"?"bottom":v.decimals_position,active_when:n.active_when==="action"?"action":v.active_when,target_modes:Array.isArray(n.target_modes)?n.target_modes.map(String):[...at],glow:{enabled:n.glow===void 0?L.enabled:n.glow!==!1&&String(n.glow)!=="false",size:$(c)&&c>=0?c:L.size,opacity:$(p)?Y(p,0,100):L.opacity},max_size:$(m)&&m>0?m:0,padding:$(g)?Y(g,0,40):0,button:Rt(n),colors:s,ui_colors:a}}var Ot=["unavailable","unknown"],_i=["idle","off"];function De(n,e){if(!n||Ot.includes(n.state)||n.state==="off")return!1;if(e==="action"){let t=n.attributes?.hvac_action;if(typeof t=="string")return!_i.includes(t)}return!0}function Ue(n,e){if(!n.entities.length)return;let t=n.entities.map((s,a)=>({index:a,entityConfig:s,stateObj:e?.states?.[s.entity]})),i=t.find(s=>De(s.stateObj,n.active_when));!i&&n.active_when==="action"&&(i=t.find(s=>s.stateObj&&!Ot.includes(s.stateObj.state)&&s.stateObj.state!=="off")),i||(i=t.find(s=>s.stateObj&&!Ot.includes(s.stateObj.state))),i||(i=t[0]);let o=i.stateObj?.state,r=o&&!Ot.includes(o)?o:"off";return{...i,mode:r}}function bi(n){let e=_(n?.attributes?.current_temperature);return Number.isFinite(e)?e:void 0}function yi(n,e){if(!n)return;let t;if(e)t=n.attributes?.[e];else{let o=n.entity_id?.split(".")[0];o==="climate"?t=n.attributes?.current_temperature:o==="weather"?t=n.attributes?.temperature:t=n.state}let i=_(t);return Number.isFinite(i)?i:void 0}function Fe(n,e,t){return n.temperature_entity?yi(e?.states?.[n.temperature_entity],n.temperature_attribute):bi(t?.stateObj)}function Ie(n,e){return n.glow.enabled&&n.glow.opacity>0&&!!e&&De(e.stateObj,n.active_when)}function oe(n,e,t){if(!n||!t.includes(e))return{kind:"none"};let i=n.attributes??{},o=_(i.temperature),r=_(i.target_temp_low),s=_(i.target_temp_high);return Number.isFinite(r)&&Number.isFinite(s)&&(e==="heat_cool"||!Number.isFinite(o))?{kind:"range",low:r,high:s}:Number.isFinite(o)?{kind:"single",value:o}:{kind:"none"}}function Ve(n,e){let t=_(n?.attributes?.target_temp_step);return Number.isFinite(t)&&t>0?t:e?.config?.unit_system?.temperature==="\xB0F"?1:.5}function je(n,e){let[t,i=""]=n.toFixed(e).split(".");return{int:t,dec:i}}function Bt(n,e){return e.includes(n)?[{type:"setpoint_down"},{type:"setpoint_up"}]:[]}function qe(n,e,t){let i=n.modes?.[e];return Array.isArray(i)?i:Bt(e,t)}function Ke(n){let e=n?.attributes?.hvac_modes;if(!Array.isArray(e)||!e.length)return[...st];let t=st.filter(r=>e.includes(r)),i=e.filter(r=>!st.includes(r));return[...t.includes("off")?t:["off",...t],...i]}var{I:co}=xe;var vi={},We=(n,e=vi)=>n._$AH=e;var Ge=Ct(class extends K{constructor(){super(...arguments),this.key=f}render(n,e){return this.key=n,e}update(n,[e,t]){return e!==this.key&&(We(n),this.key=e),t}});var ct=class extends x{constructor(){super(),this.label="",this.value="#000000",this.overridden=!1,this.resetLabel="Restore default",this.alphaLabel="Opacity"}_emit(e){this.dispatchEvent(new CustomEvent("color-changed",{detail:{value:e}}))}_rgba(){return k(this.value)??{r:0,g:0,b:0,a:1}}_onPicker(e){let t=k(e.target.value);t&&this._emit(C({...t,a:this._rgba().a}))}_onAlpha(e){let t=Number(e.target.value)/100;Number.isFinite(t)&&this._emit(C({...this._rgba(),a:t}))}_onText(e){let t=e.target,i=t.value.trim();/^[0-9a-f]{3,8}$/i.test(i)&&(i=`#${i}`);let o=k(i);if(!o){t.value=this._display(),t.classList.add("bad"),window.setTimeout(()=>t.classList.remove("bad"),600);return}this._emit(C(o))}_display(){let e=k(this.value);return e?C(e):this.value??""}render(){let e=k(this.value),t=this._rgba(),i=C({...t,a:1}),o=Math.round(t.a*100);return h`
      <div class="cf">
        <span class="lbl">${this.label}</span>
        <div class="ctl">
          <label class="sw" style="--c:${e?C(t):this.value}">
            <input type="color" .value=${i} aria-label=${this.label} @input=${this._onPicker} />
          </label>
          <input
            class="txt"
            type="text"
            spellcheck="false"
            autocomplete="off"
            maxlength="9"
            aria-label=${`${this.label} (#RRGGBBAA)`}
            .value=${this._display()}
            @change=${this._onText}
          />
          <input
            class="alpha"
            type="range"
            min="0"
            max="100"
            step="1"
            title=${this.alphaLabel}
            aria-label=${`${this.label}: ${this.alphaLabel}`}
            .value=${String(o)}
            style="--c:${C({...t,a:1})}"
            @input=${this._onAlpha}
          />
          <span class="pct">${o}%</span>
          ${this.overridden?h`<button
                class="rst"
                type="button"
                title=${this.resetLabel}
                aria-label=${this.resetLabel}
                @click=${()=>this.dispatchEvent(new CustomEvent("color-reset"))}
              >
                <ha-icon icon="mdi:restore"></ha-icon>
              </button>`:h`<span class="rst-space"></span>`}
        </div>
      </div>
    `}};ct.properties={label:{type:String},value:{type:String},overridden:{type:Boolean},resetLabel:{type:String},alphaLabel:{type:String}},ct.styles=N`
    :host {
      display: block;
    }
    .cf {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 4px 0;
    }
    .lbl {
      font-size: 0.9em;
      color: var(--primary-text-color);
    }
    .ctl {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .sw {
      position: relative;
      flex: none;
      width: 34px;
      height: 34px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      overflow: hidden;
      cursor: pointer;
      /* checkerboard so the transparency is visible */
      background:
        linear-gradient(var(--c), var(--c)),
        conic-gradient(#bbb 25%, #fff 0 50%, #bbb 0 75%, #fff 0) 0 0 / 10px 10px;
    }
    .sw input {
      position: absolute;
      inset: -6px;
      width: 150%;
      height: 150%;
      opacity: 0;
      cursor: pointer;
    }
    .txt {
      flex: none;
      width: 7.6em;
      box-sizing: border-box;
      padding: 7px 8px;
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      background: var(--card-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
      font-family: var(--code-font-family, monospace);
      font-size: 0.85em;
      text-transform: lowercase;
    }
    .txt:focus {
      outline: 2px solid var(--primary-color);
      outline-offset: -1px;
    }
    .txt.bad {
      border-color: var(--error-color, #db4437);
    }
    .alpha {
      flex: 1;
      min-width: 60px;
      accent-color: var(--primary-color);
    }
    .pct {
      flex: none;
      width: 3em;
      text-align: right;
      font-size: 0.8em;
      color: var(--secondary-text-color);
    }
    .rst,
    .rst-space {
      flex: none;
      width: 32px;
      height: 32px;
    }
    .rst {
      padding: 0;
      border: 0;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: transparent;
      color: var(--primary-color);
      cursor: pointer;
    }
    .rst:hover {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
  `;customElements.get("arco-climate-color-field")||customElements.define("arco-climate-color-field",ct);var ne=["heat","cool","heat_cool","auto","dry","fan_only"],re=["background","disc","track","dot","target_dot","text","button","button_text"],Je=["min","max","arc_angle","font_size","decimals","max_size","padding","glow_size","glow_opacity"],$i=[...Je,"decimals_position","active_when","target_modes","glow","scale_mode"],Ye={max_size:0,padding:0,glow:!0,scale_mode:"global"};async function xi(){if(!customElements.get("ha-form"))try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}}var wi=n=>JSON.parse(JSON.stringify(n));function Ci(n){let e={};for(let[t,i]of Object.entries(n))i==null||i===""||(e[t]=i);if(e.type==="custom")delete e.step,delete e.target,e.entity?e.show_state===!0&&delete e.show_state:(delete e.attribute,delete e.unit,delete e.show_state);else{for(let t of["text","entity","attribute","unit","show_state","tap_action","hold_action"])delete e[t];e.target==="both"&&delete e.target}return e}var dt=class extends x{constructor(){super();this._styleLabel=t=>t.title??u(this.hass,`editor.style.${t.name??""}`);this._computeHelper=t=>t.name==="temperature_entity"?u(this.hass,"editor.sensor_help"):"";this._computeLabel=t=>t.title?t.title:u(this.hass,`editor.${t.name??""}`);this._open=new Set,this._addKey=0}connectedCallback(){super.connectedCallback(),xi()}setConfig(t){this._config={...t,entities:ie(t.entities)}}get _targetModes(){return this._config?.target_modes??[...at]}_emit(t){this._config=t,W(this,"config-changed",{config:t})}_toggle(t){let i=new Set(this._open);i.delete(t)||i.add(t),this._open=i}_remapOpen(t){let i=new Set;for(let o of this._open){let r=/^e:(\d+)(.*)$/.exec(o);if(!r)i.add(o);else{let s=t(Number(r[1]));s!==void 0&&i.add(`e:${s}${r[2]}`)}}this._open=i}_sensorSchema(){let t=this._config?.temperature_entity;return[{name:"temperature_entity",selector:{entity:{domain:["sensor","climate","weather","input_number","number"]}}},...t?[{name:"temperature_attribute",selector:{attribute:{entity_id:t}}}]:[]]}_applySensor(t,i){let o=this._config,r=typeof i.temperature_entity=="string"?i.temperature_entity:"";if(r!==(o.temperature_entity??""))r?t.temperature_entity=r:delete t.temperature_entity,delete t.temperature_attribute;else{let s=typeof i.temperature_attribute=="string"?i.temperature_attribute:"";s&&r?t.temperature_attribute=s:delete t.temperature_attribute}}_generalData(){let t=this._config;return{temperature_entity:t.temperature_entity??"",temperature_attribute:t.temperature_attribute??"",min:t.min??v.min,max:t.max??v.max,scale_mode:t.scale_mode??"global",arc_angle:t.arc_angle??v.arc_angle,font_size:t.font_size??v.font_size,decimals:String(t.decimals??v.decimals),decimals_position:t.decimals_position??v.decimals_position,active_when:t.active_when??v.active_when,target_modes:t.target_modes??at,max_size:t.max_size??0,padding:t.padding??0,glow:t.glow??L.enabled,glow_size:t.glow_size??L.size,glow_opacity:t.glow_opacity??L.opacity}}_generalSchema(){let t=this.hass,i=(o,r)=>({value:o,label:r});return[{type:"expandable",name:"",title:u(t,"editor.section.scale"),schema:[{name:"scale_mode",selector:{select:{mode:"list",options:[i("global",u(t,"editor.scale_mode.global")),i("per_mode",u(t,"editor.scale_mode.per_mode"))]}}},{type:"grid",name:"",schema:[{name:"min",selector:{number:{mode:"box",step:.5}}},{name:"max",selector:{number:{mode:"box",step:.5}}}]},{name:"arc_angle",selector:{number:{min:180,max:320,step:5,mode:"slider"}}}]},{type:"expandable",name:"",title:u(t,"editor.section.number"),schema:[...this._sensorSchema(),{name:"font_size",selector:{number:{min:30,max:160,step:1,mode:"slider"}}},{type:"grid",name:"",schema:[{name:"decimals",selector:{select:{mode:"dropdown",options:[i("0","0"),i("1","1"),i("2","2")]}}},{name:"decimals_position",selector:{select:{mode:"dropdown",options:[i("top",u(t,"editor.top")),i("bottom",u(t,"editor.bottom"))]}}}]}]},{type:"expandable",name:"",title:u(t,"editor.section.size"),schema:[{name:"max_size",selector:{number:{min:0,max:1200,step:10,mode:"box",unit_of_measurement:"px"}}},{name:"padding",selector:{number:{min:0,max:40,step:1,mode:"slider",unit_of_measurement:"%"}}}]},{type:"expandable",name:"",title:u(t,"editor.section.glow"),schema:[{name:"glow",selector:{boolean:{}}},{name:"glow_size",selector:{number:{min:0,max:150,step:1,mode:"slider"}}},{name:"glow_opacity",selector:{number:{min:0,max:100,step:1,mode:"slider",unit_of_measurement:"%"}}}]},{type:"expandable",name:"",title:u(t,"editor.section.behavior"),schema:[{name:"active_when",selector:{select:{mode:"list",options:[i("mode",u(t,"editor.active_when.mode")),i("action",u(t,"editor.active_when.action"))]}}},{name:"target_modes",selector:{select:{multiple:!0,mode:"list",options:["heat","cool","heat_cool","auto","dry","fan_only"].map(o=>i(o,Pt(t,o)))}}}]}]}_generalChanged(t){t.stopPropagation();let i=t.detail.value,o=this._generalData(),r={...this._config};this._applySensor(r,i);for(let s of $i){if(JSON.stringify(i[s])===JSON.stringify(o[s]))continue;let a=i[s];if(a==null||a===""||typeof a=="number"&&Number.isNaN(a)){delete r[s];continue}Je.includes(s)&&(a=Number(a)),s in Ye&&a===Ye[s]?delete r[s]:r[s]=a}this._emit(r)}_styleSchema(t){let i=(o,r,s)=>({name:o,selector:{number:{min:r,max:s,step:1,mode:"box"}}});return[{type:"grid",name:"",schema:[i("width",16,240),i("height",16,160)]},{type:"grid",name:"",schema:[i("font_size",6,80),i("icon_size",6,100)]},...t?[i("gap",0,80)]:[],{type:"grid",name:"",schema:[i("radius_top_left",0,100),i("radius_top_right",0,100),i("radius_bottom_left",0,100),i("radius_bottom_right",0,100)]}]}get _buttonBase(){return Rt(this._config??{})}_pillBase(t,i,o){return Qt(this._buttonBase,{index:i,count:o,step:t.type!=="custom"})}_buttonsStyleChanged(t){t.stopPropagation();let i=this._config,o=rt(i,"button_",this._buttonBase,!0);this._emit(te(i,"button_",t.detail.value,o,!0))}_colorEntry(t){let o={...lt,...ot}[t]??"#000000",r=this._config?.colors?.[t];return{value:r===void 0?o:Yt(r)??O(r,o),overridden:r!==void 0&&!Jt(r,o)}}_colorChanged(t,i){let o={...lt,...ot},r={...this._config?.colors??{}};i===void 0||Jt(i,o[t])?delete r[t]:r[t]=i;let s={...this._config};Object.keys(r).length?s.colors=r:delete s.colors,this._emit(s)}_resetColors(){let t={...this._config};delete t.colors,this._emit(t)}_resetButtonsStyle(){this._emit(ee(this._config,"button_",!0))}_colorField(t,i){let{value:o,overridden:r}=this._colorEntry(t);return h`<arco-climate-color-field
      .label=${i}
      .value=${o}
      .overridden=${r}
      .resetLabel=${u(this.hass,"editor.restore_default")}
      .alphaLabel=${u(this.hass,"editor.opacity")}
      @color-changed=${s=>this._colorChanged(t,s.detail.value)}
      @color-reset=${()=>this._colorChanged(t,void 0)}
    ></arco-climate-color-field>`}_section(t,i,o,r){let s=this._open.has(t);return h`
      <div class="sec">
        <button class="shead" type="button" aria-expanded=${s} @click=${()=>this._toggle(t)}>
          <span class="grow">${i}</span>
          ${r?h`<span class="badge">${r}</span>`:f}
          <ha-icon .icon=${s?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
        </button>
        ${s?h`<div class="sbody">${o()}</div>`:f}
      </div>
    `}_renderButtonsStyle(){let t=this.hass,i=this._config;return h`
      <div class="help">${u(t,"editor.style_help")}</div>
      <ha-form
        .hass=${t}
        .data=${rt(i,"button_",this._buttonBase,!0)}
        .schema=${this._styleSchema(!0)}
        .computeLabel=${this._styleLabel}
        @value-changed=${this._buttonsStyleChanged}
      ></ha-form>
      ${Tt(i,"button_",!1)?h`<div class="row">
            <button class="btn ghost" type="button" @click=${()=>this._resetButtonsStyle()}>
              <ha-icon icon="mdi:restore"></ha-icon>${u(t,"editor.restore_default")}
            </button>
          </div>`:f}
    `}_renderColors(){let t=this.hass,i=[...re,...ne].some(o=>this._colorEntry(o).overridden);return h`
      <div class="help">${u(t,"editor.colors_help")}</div>
      <div class="subtitle">${u(t,"editor.colors_components")}</div>
      ${re.map(o=>this._colorField(o,u(t,`editor.color.${o}`)))}
      <div class="subtitle">${u(t,"editor.colors_modes")}</div>
      ${ne.map(o=>this._colorField(o,Pt(t,o)))}
      ${i?h`<div class="row">
            <button class="btn ghost" type="button" @click=${()=>this._resetColors()}>
              <ha-icon icon="mdi:restore"></ha-icon>${u(t,"editor.restore_all_colors")}
            </button>
          </div>`:f}
    `}_addEntity(t){t.stopPropagation();let i=t.detail.value?.entity;if(!i)return;let o=this._config;this._emit({...o,entities:[...o.entities,{entity:i}]}),this._open=new Set(this._open).add(`e:${o.entities.length}`),this._addKey++}_entityChanged(t,i){i.stopPropagation();let o=i.detail.value?.entity,r=this._config;if(!o||o===r.entities[t].entity)return;let s=[...r.entities];s[t]={...s[t],entity:o},this._emit({...r,entities:s})}_move(t,i){let o=this._config,r=t+i;if(r<0||r>=o.entities.length)return;let s=[...o.entities];[s[t],s[r]]=[s[r],s[t]],this._remapOpen(a=>a===t?r:a===r?t:a),this._emit({...o,entities:s})}_removeEntity(t){let i=this._config,o=i.entities.filter((r,s)=>s!==t);this._remapOpen(r=>r===t?void 0:r>t?r-1:r),this._emit({...i,entities:o})}_setButtons(t,i,o){let r=this._config,s=r.entities[t],a=(s.modes??{})[i]??Bt(i,this._targetModes),l=o(wi(a)),d={...s.modes??{}};l===void 0?delete d[i]:d[i]=l;let c=[...r.entities],p={...s,modes:d};Object.keys(d).length||delete p.modes,c[t]=p,this._emit({...r,entities:c})}_buttonChanged(t,i,o,r){r.stopPropagation(),this._setButtons(t,i,s=>{let a=s[o],l=this._buttonData(a),d={...r.detail.value};d.show_state===l.show_state&&(d.show_state=a.show_state),d.type!==a.type&&delete d.icon;let c=Ci(d);return s.map((p,m)=>m===o?c:p)})}_closePillPanels(t,i){let o=`e:${t}:m:${i}:p:`;this._open=new Set([...this._open].filter(r=>!r.startsWith(o)))}_moveButton(t,i,o,r){this._closePillPanels(t,i),this._setButtons(t,i,s=>{let a=o+r;return a<0||a>=s.length||([s[o],s[a]]=[s[a],s[o]]),s})}_buttonData(t){return t.type==="custom"?{...t,show_state:t.show_state??!!t.entity}:{...t,target:t.target??"both"}}_buttonSchema(t,i){let o=this.hass,r=(a,l)=>({value:a,label:l}),s={name:"type",required:!0,selector:{select:{mode:"dropdown",options:["setpoint_down","setpoint_up","custom"].map(a=>r(a,u(o,`editor.type.${a}`)))}}};return t.type==="custom"?[s,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}}},{name:"text",selector:{text:{}}}]},{name:"entity",selector:{entity:{}}},...t.entity?[{type:"grid",name:"",schema:[{name:"attribute",selector:{attribute:{entity_id:t.entity}}},{name:"unit",selector:{text:{}}}]},{name:"show_state",selector:{boolean:{}}}]:[],{name:"tap_action",selector:{ui_action:{default_action:t.entity?"more-info":"none"}}},{name:"hold_action",selector:{ui_action:{default_action:"none"}}}]:[s,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{placeholder:t.type==="setpoint_up"?"mdi:plus":"mdi:minus"}}},{name:"step",selector:{number:{min:.1,max:5,step:.1,mode:"box"}}}]},...i==="heat_cool"||i==="auto"?[{name:"target",selector:{select:{mode:"dropdown",options:["both","low","high"].map(a=>r(a,u(o,`editor.target.${a}`)))}}}]:[]]}_icon(t,i,o,r=!1){return h`<button
      class="ib"
      type="button"
      title=${u(this.hass,i)}
      aria-label=${u(this.hass,i)}
      ?disabled=${r}
      @click=${o}
    >
      <ha-icon .icon=${t}></ha-icon>
    </button>`}render(){if(!this._config)return h``;let t=this.hass,i=this._config.entities,o=i.map(r=>r.entity);return h`
      <div class="editor">
        <div class="title">${u(t,"editor.entities")}</div>
        <div class="help">${u(t,"editor.entities_help")}</div>

        ${i.length?i.map((r,s)=>this._renderEntity(r,s,i.length)):h`<div class="help empty">${u(t,"editor.no_entities")}</div>`}

        ${Ge(this._addKey,h`<ha-form
            .hass=${t}
            .data=${{}}
            .schema=${[{name:"entity",selector:{entity:{domain:"climate",exclude_entities:o}}}]}
            .computeLabel=${()=>u(t,"editor.add_entity")}
            @value-changed=${this._addEntity}
          ></ha-form>`)}

        <ha-form
          class="general"
          .hass=${t}
          .data=${this._generalData()}
          .schema=${this._generalSchema()}
          .computeLabel=${this._computeLabel}
          .computeHelper=${this._computeHelper}
          @value-changed=${this._generalChanged}
        ></ha-form>

        ${this._section("s:buttons",u(t,"editor.section.buttons"),()=>this._renderButtonsStyle(),Tt(this._config,"button_",!1)?u(t,"editor.customized"):void 0)}
        ${this._section("s:colors",u(t,"editor.section.colors"),()=>this._renderColors(),[...re,...ne].some(r=>this._colorEntry(r).overridden)?u(t,"editor.customized"):void 0)}
      </div>
    `}_renderEntity(t,i,o){let r=`e:${i}`,s=this._open.has(r),a=this.hass?.states[t.entity];return h`
      <div class="ecard">
        <div class="ehead">
          <span class="prio" title=${u(this.hass,"editor.priority")}>${i+1}</span>
          <ha-form
            class="grow"
            .hass=${this.hass}
            .data=${{entity:t.entity}}
            .schema=${[{name:"entity",selector:{entity:{domain:"climate"}}}]}
            .computeLabel=${this._computeLabel}
            @value-changed=${l=>this._entityChanged(i,l)}
          ></ha-form>
          ${this._icon("mdi:arrow-up","editor.move_up",()=>this._move(i,-1),i===0)}
          ${this._icon("mdi:arrow-down","editor.move_down",()=>this._move(i,1),i===o-1)}
          ${this._icon(s?"mdi:chevron-up":"mdi:chevron-down","editor.expand",()=>this._toggle(r))}
          ${this._icon("mdi:delete-outline","editor.remove",()=>this._removeEntity(i))}
        </div>
        ${s?h`<div class="modes">
              <div class="help">${u(this.hass,"editor.modes_title")}</div>
              ${Ke(a).map(l=>this._renderMode(t,i,l))}
            </div>`:f}
      </div>
    `}_scaleData(t,i){let o=t.scale?.[i],r=this._config;return{min:o?.min??r.min??v.min,max:o?.max??r.max??v.max}}_scaleChanged(t,i,o){o.stopPropagation();let r=this._config,s=r.entities[t],a=this._scaleData(s,i),l={...s.scale??{}},d={...l[i]??{}};for(let m of["min","max"]){let g=o.detail.value[m];if(g===a[m])continue;let b=typeof g=="number"?g:Number(g);g==null||g===""||!Number.isFinite(b)?delete d[m]:d[m]=b}Object.keys(d).length?l[i]=d:delete l[i];let c={...s,scale:l};Object.keys(l).length||delete c.scale;let p=[...r.entities];p[t]=c,this._emit({...r,entities:p})}_resetScale(t,i){let o=this._config,r=o.entities[t],s={...r.scale??{}};delete s[i];let a={...r,scale:s};Object.keys(s).length||delete a.scale;let l=[...o.entities];l[t]=a,this._emit({...o,entities:l})}_renderScale(t,i,o){if(this._config?.scale_mode!=="per_mode")return f;let r=this.hass,s=t.scale?.[o];return h`
      <div class="subtitle">${u(r,"editor.mode_scale")}</div>
      <div class="help">${u(r,"editor.mode_scale_help")}</div>
      <ha-form
        .hass=${r}
        .data=${this._scaleData(t,o)}
        .schema=${[{type:"grid",name:"",schema:[{name:"min",selector:{number:{mode:"box",step:.5}}},{name:"max",selector:{number:{mode:"box",step:.5}}}]}]}
        .computeLabel=${this._computeLabel}
        @value-changed=${a=>this._scaleChanged(i,o,a)}
      ></ha-form>
      ${s?h`<div class="row">
            <button class="btn ghost" type="button" @click=${()=>this._resetScale(i,o)}>
              <ha-icon icon="mdi:restore"></ha-icon>${u(r,"editor.scale_use_global")}
            </button>
          </div>`:f}
    `}_renderMode(t,i,o){let r=this.hass,s=`e:${i}:m:${o}`,a=this._open.has(s),l=t.modes?.[o],d=O(this._config?.colors?.[o],lt[o]??"#888"),c=l===void 0?Bt(o,this._targetModes).length?u(r,"editor.buttons_default"):u(r,"editor.buttons_none"):l.length?u(r,"editor.buttons_count",{n:l.length}):u(r,"editor.buttons_none");return h`
      <div class="mode">
        <button class="mhead" type="button" @click=${()=>this._toggle(s)} aria-expanded=${a}>
          <span class="cdot" style="background:${d}"></span>
          <span class="mname">${Pt(r,o)}</span>
          <span class="msum">${c}</span>
          <ha-icon .icon=${a?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
        </button>
        ${a?h`<div class="mbody">
              ${this._renderScale(t,i,o)}
              ${l===void 0?h`<button class="btn" type="button" @click=${()=>this._setButtons(i,o,p=>p)}>
                    ${u(r,"editor.customize")}
                  </button>`:h`
                    ${l.map((p,m)=>this._renderButtonEditor(i,o,p,m,l.length))}
                    <div class="row">
                      <button
                        class="btn"
                        type="button"
                        @click=${()=>this._setButtons(i,o,p=>[...p,{type:"custom",icon:"mdi:gesture-tap"}])}
                      >
                        <ha-icon icon="mdi:plus"></ha-icon>${u(r,"editor.add_button")}
                      </button>
                      <button class="btn ghost" type="button" @click=${()=>this._setButtons(i,o,()=>{})}>
                        ${u(r,"editor.reset_default")}
                      </button>
                    </div>
                  `}
            </div>`:f}
      </div>
    `}_renderButtonEditor(t,i,o,r,s){return h`
      <div class="brow">
        <div class="bhead">
          <span class="grow">${u(this.hass,"editor.pill",{n:r+1})}</span>
          ${this._icon("mdi:arrow-up","editor.move_up",()=>this._moveButton(t,i,r,-1),r===0)}
          ${this._icon("mdi:arrow-down","editor.move_down",()=>this._moveButton(t,i,r,1),r===s-1)}
          ${this._icon("mdi:delete-outline","editor.remove",()=>{this._closePillPanels(t,i),this._setButtons(t,i,a=>a.filter((l,d)=>d!==r))})}
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${this._buttonData(o)}
          .schema=${this._buttonSchema(o,i)}
          .computeLabel=${this._computeLabel}
          @value-changed=${a=>this._buttonChanged(t,i,r,a)}
        ></ha-form>
        ${this._renderPillStyle(t,i,o,r,s)}
      </div>
    `}_pillStyleChanged(t,i,o,r){r.stopPropagation(),this._setButtons(t,i,s=>{let a=s[o],l=rt(a,"",this._pillBase(s[o],o,s.length),!1),d=te(a,"",r.detail.value,l,!1);return s.map((c,p)=>p===o?d:c)})}_pillColorChanged(t,i,o,r,s){this._setButtons(t,i,a=>a.map((l,d)=>{if(d!==o)return l;let c={...l};return s===void 0?delete c[r]:c[r]=s,c}))}_resetPillStyle(t,i,o){this._setButtons(t,i,r=>r.map((s,a)=>a===o?ee(s,"",!1,!0):s))}_renderPillStyle(t,i,o,r,s){let a=this.hass,l=o,d=Tt(l,"",!0),c=(p,m,g)=>{let b=this._colorEntry(g).value,y=l[p];return h`<arco-climate-color-field
        .label=${u(a,m)}
        .value=${y===void 0?b:Yt(y)??O(y,b)}
        .overridden=${y!==void 0}
        .resetLabel=${u(a,"editor.inherit")}
        .alphaLabel=${u(a,"editor.opacity")}
        @color-changed=${A=>this._pillColorChanged(t,i,r,p,A.detail.value)}
        @color-reset=${()=>this._pillColorChanged(t,i,r,p,void 0)}
      ></arco-climate-color-field>`};return this._section(`e:${t}:m:${i}:p:${r}`,u(a,"editor.pill_style"),()=>h`
        <div class="help">${u(a,"editor.pill_style_help")}</div>
        <ha-form
          .hass=${a}
          .data=${rt(l,"",this._pillBase(o,r,s),!1)}
          .schema=${this._styleSchema(!1)}
          .computeLabel=${this._styleLabel}
          @value-changed=${p=>this._pillStyleChanged(t,i,r,p)}
        ></ha-form>
        ${c("background","editor.color.button","button")}
        ${c("color","editor.color.button_text","button_text")}
        ${d?h`<div class="row">
              <button class="btn ghost" type="button" @click=${()=>this._resetPillStyle(t,i,r)}>
                <ha-icon icon="mdi:restore"></ha-icon>${u(a,"editor.inherit_all")}
              </button>
            </div>`:f}
      `,d?u(a,"editor.customized"):void 0)}};dt.properties={hass:{attribute:!1},_config:{state:!0},_open:{state:!0},_addKey:{state:!0}},dt.styles=N`
    :host {
      display: block;
    }
    .editor {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .title {
      font-size: 1.05em;
      font-weight: 500;
      margin-top: 4px;
    }
    .help {
      color: var(--secondary-text-color);
      font-size: 0.875em;
    }
    .help.empty {
      padding: 8px 0;
    }
    .grow {
      flex: 1;
      min-width: 0;
    }
    .general {
      margin-top: 8px;
    }
    .title.sep {
      margin-top: 12px;
    }
    .subtitle {
      margin-top: 8px;
      font-size: 0.9em;
      font-weight: 500;
      color: var(--secondary-text-color);
    }

    .sec {
      border: 1px solid var(--divider-color);
      border-radius: 10px;
      overflow: hidden;
    }
    .shead {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border: 0;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      font-weight: 500;
      text-align: left;
      cursor: pointer;
    }
    .sbody {
      padding: 4px 12px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .badge {
      flex: none;
      padding: 2px 8px;
      border-radius: 10px;
      font-size: 0.75em;
      font-weight: 500;
      background: color-mix(in srgb, var(--primary-color) 18%, transparent);
      color: var(--primary-color);
    }

    .ecard {
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      padding: 4px 8px 8px;
      background: var(--card-background-color);
    }
    .ehead {
      display: flex;
      align-items: center;
      gap: 2px;
    }
    .prio {
      flex: none;
      width: 24px;
      height: 24px;
      margin-right: 4px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      font-size: 0.8em;
      font-weight: 600;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }

    .ib {
      flex: none;
      width: 36px;
      height: 36px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    .ib:hover:not([disabled]) {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    .ib[disabled] {
      opacity: 0.3;
      cursor: default;
    }

    .modes {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-top: 4px;
      padding-left: 8px;
    }
    .mode {
      border: 1px solid var(--divider-color);
      border-radius: 10px;
      overflow: hidden;
    }
    .mhead {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border: 0;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .cdot {
      flex: none;
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }
    .mname {
      font-weight: 500;
    }
    .msum {
      flex: 1;
      color: var(--secondary-text-color);
      font-size: 0.85em;
    }
    .mbody {
      padding: 4px 12px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .brow {
      border-top: 1px solid var(--divider-color);
      padding-top: 4px;
    }
    .brow:first-child {
      border-top: 0;
    }
    .bhead {
      display: flex;
      align-items: center;
      font-weight: 500;
      font-size: 0.9em;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border: 0;
      border-radius: 18px;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font: inherit;
      font-size: 0.9em;
      font-weight: 500;
      cursor: pointer;
    }
    .btn.ghost {
      background: transparent;
      color: var(--primary-color);
    }
    .btn ha-icon {
      --mdc-icon-size: 18px;
    }
  `;customElements.get("arco-climate-editor")||customElements.define("arco-climate-editor",dt);var Ei=700,Ai=5e3,ut=class extends x{constructor(){super(...arguments);this._watched=[]}static getConfigElement(){return document.createElement("arco-climate-editor")}static getStubConfig(t){return{type:"custom:arco-climate",entities:Object.keys(t?.states??{}).filter(o=>o.startsWith("climate.")).slice(0,2).map(o=>({entity:o}))}}setConfig(t){this._config=He(t);let i=new Set;this._config.temperature_entity&&i.add(this._config.temperature_entity);for(let o of this._config.entities){i.add(o.entity);for(let r of Object.values(o.modes??{}))for(let s of r??[])s.type==="custom"&&s.entity&&i.add(s.entity)}this._watched=[...i]}getCardSize(){return 6}getGridOptions(){return{columns:6,rows:"auto",min_columns:2}}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._commitTimer),window.clearTimeout(this._clearTimer)}shouldUpdate(t){if(!this._config)return!1;if(t.has("_config")||t.has("_pending"))return!0;let i=t.get("hass");return!i||!this.hass||i.language!==this.hass.language?!0:this._watched.some(o=>i.states[o]!==this.hass.states[o])}willUpdate(t){t.has("hass")&&this._pending?.sent&&this._reconcilePending()}_reconcilePending(){let t=this._pending,i=t&&this.hass?.states[t.entityId];if(!t||!i)return;Object.entries(t.values).every(([r,s])=>Math.abs(_(i.attributes?.[r])-s)<1e-6)&&(window.clearTimeout(this._clearTimer),this._pending=void 0)}_effectiveState(t){let i=t.stateObj,o=this._pending;return!i||!o||o.entityId!==i.entity_id?i:{...i,attributes:{...i.attributes,...o.values}}}_step(t,i){let o=this._config,r=this.hass,s=this._effectiveState(t);if(!o||!r||!s)return;let a=oe(s,t.mode,o.target_modes);if(a.kind==="none")return;let l=$(i.step)&&i.step>0?i.step:Ve(s,r),d=i.type==="setpoint_up"?1:-1,c=_(s.attributes.min_temp),p=_(s.attributes.max_temp),m=y=>Y(y,Number.isFinite(c)?c:-1/0,Number.isFinite(p)?p:1/0),g=y=>m(Le(y+d*l,l)),b={};if(a.kind==="single")b.temperature=g(a.value);else{let y=i.target??"both",A=y==="high"?a.low:g(a.low),j=y==="low"?a.high:g(a.high);A>j&&(y==="low"?A=j:j=A),b.target_temp_low=A,b.target_temp_high=j}this._pending={entityId:t.entityConfig.entity,values:b,sent:!1},window.clearTimeout(this._commitTimer),window.clearTimeout(this._clearTimer),this._commitTimer=window.setTimeout(()=>this._commit(),Ei)}_commit(){let t=this._pending;!t||!this.hass||(this._pending={...t,sent:!0},this._clearTimer=window.setTimeout(()=>this._pending=void 0,Ai),Promise.resolve(this.hass.callService("climate","set_temperature",{entity_id:t.entityId,...t.values})).catch(()=>{window.clearTimeout(this._clearTimer),this._pending=void 0}))}render(){let t=this._config;if(!t.entities.length)return h`<ha-card><div class="empty">${u(this.hass,"card.empty")}</div></ha-card>`;let i=Ue(t,this.hass),o=this._effectiveState(i),r=Fe(t,this.hass,i),s=oe(o,i.mode,t.target_modes),a=s.kind==="single"?[s.value]:s.kind==="range"?[s.low,s.high]:[],l=Ne(t,i.entityConfig,i.mode),d=i.mode!=="off"&&!t.target_modes.includes(i.mode),c=ze({min:l.min,max:l.max,sweep:t.arc_angle,current:r,targets:a,full:d}),p=t.colors[i.mode]??t.colors.off,m=r===void 0?void 0:je(r,t.decimals),g=qe(i.entityConfig,i.mode,t.target_modes),y=`${t.temperature_entity?this.hass?.states?.[t.temperature_entity]?.attributes?.friendly_name??t.temperature_entity:o?.attributes?.friendly_name??i.entityConfig.entity}: ${m?`${m.int}${m.dec?"."+m.dec:""}`:u(this.hass,"card.no_value")}`,A={};for(let S of kt){let pt=t.ui_colors[S];pt&&(A[`--cac-${nt[S]}`]=pt)}t.max_size>0&&(A["--cac-max"]=`${t.max_size}px`);let j=Ie(t,i)?h`<div
          class="glow"
          style=${V({"box-shadow":`0 0 ${E(t.glow.size)} 0 color-mix(in srgb, ${p} ${t.glow.opacity}%, transparent)`})}
        ></div>`:f;return h`
      <ha-card style=${V(A)}>
        <div class="outer">
          <div class="box">
            <div
              class="wrap"
              style=${V({"--cac-fs":String(t.font_size),"--cac-scale":String(1-2*t.padding/100)})}
            >
              ${j}
              <svg viewBox="0 0 100 100" role="img" aria-label=${y}>
                <circle class="disc" cx="50" cy="50" r="50"></circle>
                <path class="track" d=${c.track}></path>
                ${c.fill?wt`<path class="fill" d=${c.fill} style=${V({stroke:p})}></path>`:f}
                ${c.targets.map(S=>wt`<circle class="tdot" cx=${S.x} cy=${S.y} r=${2}></circle>`)}
                ${c.current?wt`<circle class="dot" cx=${c.current.x} cy=${c.current.y} r=${2}></circle>`:f}
              </svg>

              <div
                class="center"
                role="button"
                tabindex="0"
                aria-label=${u(this.hass,"card.more_info")}
                @click=${()=>this._moreInfo(i)}
                @keydown=${S=>(S.key==="Enter"||S.key===" ")&&this._moreInfo(i)}
              >
                ${m?h`<span class="int">${m.int}${m.dec?h`<span class="dec ${t.decimals_position}">${m.dec}</span>`:f}</span>`:h`<span class="int">${u(this.hass,"card.no_value")}</span>`}
              </div>

              ${g.length?h`<div class="pills" style=${V({gap:E(t.button.gap)})}>
                    ${g.map((S,pt)=>this._renderButton(S,i,s.kind!=="none",{index:pt,count:g.length}))}
                  </div>`:f}
            </div>
          </div>
        </div>
      </ha-card>
    `}_pillStyle(t,i){let o=Pe(this._config.button,t,{...i,step:t.type!=="custom"}),r=o.radius,s={"min-width":E(o.width),height:E(o.height),"font-size":E(o.font_size),"--cac-icon":E(o.icon_size),"border-radius":`${E(r.top_left)} ${E(r.top_right)} ${E(r.bottom_right)} ${E(r.bottom_left)}`};return o.background&&(s["background-color"]=o.background),o.color&&(s.color=o.color),V(s)}_moreInfo(t){W(this,"hass-more-info",{entityId:t.entityConfig.entity})}_renderButton(t,i,o,r){if(t.type==="custom")return this._renderCustom(t,r);let s=t.type==="setpoint_up";return h`<button
      class="pill"
      style=${this._pillStyle(t,r)}
      ?disabled=${!o}
      aria-label=${u(this.hass,s?"card.step_up":"card.step_down")}
      @click=${()=>this._step(i,t)}
    >
      <ha-icon .icon=${t.icon??(s?"mdi:plus":"mdi:minus")}></ha-icon>
    </button>`}_renderCustom(t,i){let o=this.hass,r=t.entity?o.states[t.entity]:void 0,l=[(t.show_state??!!t.entity)&&t.entity?this._valueText(t,r):"",t.text].filter(Boolean).join(" "),d=t.tap_action??(t.entity?{action:"more-info"}:void 0);return h`<button
      class="pill"
      style=${this._pillStyle(t,i)}
      aria-label=${l||t.icon||""}
      @click=${c=>{Se(c.currentTarget)||Wt(this,o,d,t.entity)}}
      @pointerdown=${c=>Ae(c.currentTarget,t.hold_action?()=>Wt(this,o,t.hold_action,t.entity):void 0)}
      @pointerup=${c=>Et(c.currentTarget)}
      @pointercancel=${c=>Et(c.currentTarget)}
      @pointerleave=${c=>Et(c.currentTarget)}
      @contextmenu=${c=>t.hold_action&&c.preventDefault()}
    >
      ${t.icon?h`<ha-icon .icon=${t.icon}></ha-icon>`:f}
      ${l?h`<span class="label">${l}</span>`:f}
    </button>`}_valueText(t,i){if(!i)return u(this.hass,"card.no_value");let o=t.attribute?i.attributes?.[t.attribute]:i.state;if(o==null)return u(this.hass,"card.no_value");let r=_(o),s;return Number.isFinite(r)?s=new Intl.NumberFormat(Mt(this.hass),{maximumFractionDigits:1}).format(r):!t.attribute&&this.hass?.formatEntityState?s=this.hass.formatEntityState(i):s=String(o),s+(t.unit??"")}};ut.styles=Oe,ut.properties={hass:{attribute:!1},_config:{state:!0},_pending:{state:!0}};customElements.get("arco-climate")||customElements.define("arco-climate",ut);var Lt=window;Lt.customCards=Lt.customCards||[];Lt.customCards.some(n=>n.type==="arco-climate")||Lt.customCards.push({type:"arco-climate",name:"Climate",description:u(void 0,"card.description"),preview:!0});console.info("%c ARCO-CLIMATE %c v1.3.1 ","color:#fff;background:#3da5ff;font-weight:700;border-radius:3px 0 0 3px","color:#3da5ff;background:#222;font-weight:700;border-radius:0 3px 3px 0");export{ut as ArcoClimate};
