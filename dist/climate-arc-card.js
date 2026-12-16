var K=globalThis,J=K.ShadowRoot&&(K.ShadyCSS===void 0||K.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ft=Symbol(),Ht=new WeakMap,O=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==ft)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(J&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=Ht.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&Ht.set(t,e))}return e}toString(){return this.cssText}},Pt=o=>new O(typeof o=="string"?o:o+"",void 0,ft),N=(o,...e)=>{let t=o.length===1?o[0]:e.reduce((i,n,s)=>i+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+o[s+1],o[0]);return new O(t,o,ft)},Ot=(o,e)=>{if(J)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),n=K.litNonce;n!==void 0&&i.setAttribute("nonce",n),i.textContent=t.cssText,o.appendChild(i)}},gt=J?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return Pt(t)})(o):o;var{is:be,defineProperty:ve,getOwnPropertyDescriptor:$e,getOwnPropertyNames:xe,getOwnPropertySymbols:we,getPrototypeOf:Ae}=Object,G=globalThis,Nt=G.trustedTypes,Ee=Nt?Nt.emptyScript:"",Ce=G.reactiveElementPolyfillSupport,B=(o,e)=>o,_t={toAttribute(o,e){switch(e){case Boolean:o=o?Ee:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},Dt=(o,e)=>!be(o,e),Bt={attribute:!0,type:String,converter:_t,reflect:!1,useDefault:!1,hasChanged:Dt};Symbol.metadata??=Symbol("metadata"),G.litPropertyMetadata??=new WeakMap;var $=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Bt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),n=this.getPropertyDescriptor(e,i,t);n!==void 0&&ve(this.prototype,e,n)}}static getPropertyDescriptor(e,t,i){let{get:n,set:s}=$e(this.prototype,e)??{get(){return this[t]},set(r){this[t]=r}};return{get:n,set(r){let a=n?.call(this);s?.call(this,r),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Bt}static _$Ei(){if(this.hasOwnProperty(B("elementProperties")))return;let e=Ae(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(B("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(B("properties"))){let t=this.properties,i=[...xe(t),...we(t)];for(let n of i)this.createProperty(n,t[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,n]of t)this.elementProperties.set(i,n)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let n=this._$Eu(t,i);n!==void 0&&this._$Eh.set(n,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let n of i)t.unshift(gt(n))}else e!==void 0&&t.push(gt(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ot(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,i);if(n!==void 0&&i.reflect===!0){let s=(i.converter?.toAttribute!==void 0?i.converter:_t).toAttribute(t,i.type);this._$Em=e,s==null?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(e,t){let i=this.constructor,n=i._$Eh.get(e);if(n!==void 0&&this._$Em!==n){let s=i.getPropertyOptions(n),r=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:_t;this._$Em=n;let a=r.fromAttribute(t,s.type);this[n]=a??this._$Ej?.get(n)??a,this._$Em=null}}requestUpdate(e,t,i,n=!1,s){if(e!==void 0){let r=this.constructor;if(n===!1&&(s=this[e]),i??=r.getPropertyOptions(e),!((i.hasChanged??Dt)(s,t)||i.useDefault&&i.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:n,wrapped:s},r){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),s!==!0||r!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),n===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,s]of this._$Ep)this[n]=s;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[n,s]of i){let{wrapped:r}=s,a=this[n];r!==!0||this._$AL.has(n)||a===void 0||this.C(n,void 0,s,a)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[B("elementProperties")]=new Map,$[B("finalized")]=new Map,Ce?.({ReactiveElement:$}),(G.reactiveElementVersions??=[]).push("2.1.2");var bt=globalThis,Lt=o=>o,Y=bt.trustedTypes,zt=Y?Y.createPolicy("lit-html",{createHTML:o=>o}):void 0,vt="$lit$",x=`lit$${Math.random().toFixed(9).slice(2)}$`,$t="?"+x,Se=`<${$t}>`,T=document,L=()=>T.createComment(""),z=o=>o===null||typeof o!="object"&&typeof o!="function",xt=Array.isArray,qt=o=>xt(o)||typeof o?.[Symbol.iterator]=="function",yt=`[ 	
\f\r]`,D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ut=/-->/g,It=/>/g,C=RegExp(`>|${yt}(?:([^\\s"'>=/]+)(${yt}*=${yt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ft=/'/g,Vt=/"/g,Wt=/^(?:script|style|textarea|title)$/i,wt=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),m=wt(1),it=wt(2),Je=wt(3),w=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),jt=new WeakMap,S=T.createTreeWalker(T,129);function Kt(o,e){if(!xt(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return zt!==void 0?zt.createHTML(e):e}var Jt=(o,e)=>{let t=o.length-1,i=[],n,s=e===2?"<svg>":e===3?"<math>":"",r=D;for(let a=0;a<t;a++){let c=o[a],d,u,l=-1,f=0;for(;f<c.length&&(r.lastIndex=f,u=r.exec(c),u!==null);)f=r.lastIndex,r===D?u[1]==="!--"?r=Ut:u[1]!==void 0?r=It:u[2]!==void 0?(Wt.test(u[2])&&(n=RegExp("</"+u[2],"g")),r=C):u[3]!==void 0&&(r=C):r===C?u[0]===">"?(r=n??D,l=-1):u[1]===void 0?l=-2:(l=r.lastIndex-u[2].length,d=u[1],r=u[3]===void 0?C:u[3]==='"'?Vt:Ft):r===Vt||r===Ft?r=C:r===Ut||r===It?r=D:(r=C,n=void 0);let g=r===C&&o[a+1].startsWith("/>")?" ":"";s+=r===D?c+Se:l>=0?(i.push(d),c.slice(0,l)+vt+c.slice(l)+x+g):c+x+(l===-2?a:g)}return[Kt(o,s+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},U=class o{constructor({strings:e,_$litType$:t},i){let n;this.parts=[];let s=0,r=0,a=e.length-1,c=this.parts,[d,u]=Jt(e,t);if(this.el=o.createElement(d,i),S.currentNode=this.el.content,t===2||t===3){let l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(n=S.nextNode())!==null&&c.length<a;){if(n.nodeType===1){if(n.hasAttributes())for(let l of n.getAttributeNames())if(l.endsWith(vt)){let f=u[r++],g=n.getAttribute(l).split(x),v=/([.?@])?(.*)/.exec(f);c.push({type:1,index:s,name:v[2],strings:g,ctor:v[1]==="."?Z:v[1]==="?"?Q:v[1]==="@"?tt:M}),n.removeAttribute(l)}else l.startsWith(x)&&(c.push({type:6,index:s}),n.removeAttribute(l));if(Wt.test(n.tagName)){let l=n.textContent.split(x),f=l.length-1;if(f>0){n.textContent=Y?Y.emptyScript:"";for(let g=0;g<f;g++)n.append(l[g],L()),S.nextNode(),c.push({type:2,index:++s});n.append(l[f],L())}}}else if(n.nodeType===8)if(n.data===$t)c.push({type:2,index:s});else{let l=-1;for(;(l=n.data.indexOf(x,l+1))!==-1;)c.push({type:7,index:s}),l+=x.length-1}s++}}static createElement(e,t){let i=T.createElement("template");return i.innerHTML=e,i}};function k(o,e,t=o,i){if(e===w)return e;let n=i!==void 0?t._$Co?.[i]:t._$Cl,s=z(e)?void 0:e._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),s===void 0?n=void 0:(n=new s(o),n._$AT(o,t,i)),i!==void 0?(t._$Co??=[])[i]=n:t._$Cl=n),n!==void 0&&(e=k(o,n._$AS(o,e.values),n,i)),e}var X=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,n=(e?.creationScope??T).importNode(t,!0);S.currentNode=n;let s=S.nextNode(),r=0,a=0,c=i[0];for(;c!==void 0;){if(r===c.index){let d;c.type===2?d=new R(s,s.nextSibling,this,e):c.type===1?d=new c.ctor(s,c.name,c.strings,this,e):c.type===6&&(d=new et(s,this,e)),this._$AV.push(d),c=i[++a]}r!==c?.index&&(s=S.nextNode(),r++)}return S.currentNode=T,n}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},R=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,n){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=k(this,e,t),z(e)?e===h||e==null||e===""?(this._$AH!==h&&this._$AR(),this._$AH=h):e!==this._$AH&&e!==w&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):qt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==h&&z(this._$AH)?this._$AA.nextSibling.data=e:this.T(T.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,n=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=U.createElement(Kt(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(t);else{let s=new X(n,this),r=s.u(this.options);s.p(t),this.T(r),this._$AH=s}}_$AC(e){let t=jt.get(e.strings);return t===void 0&&jt.set(e.strings,t=new U(e)),t}k(e){xt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,n=0;for(let s of e)n===t.length?t.push(i=new o(this.O(L()),this.O(L()),this,this.options)):i=t[n],i._$AI(s),n++;n<t.length&&(this._$AR(i&&i._$AB.nextSibling,n),t.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=Lt(e).nextSibling;Lt(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},M=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,n,s){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=h}_$AI(e,t=this,i,n){let s=this.strings,r=!1;if(s===void 0)e=k(this,e,t,0),r=!z(e)||e!==this._$AH&&e!==w,r&&(this._$AH=e);else{let a=e,c,d;for(e=s[0],c=0;c<s.length-1;c++)d=k(this,a[i+c],t,c),d===w&&(d=this._$AH[c]),r||=!z(d)||d!==this._$AH[c],d===h?e=h:e!==h&&(e+=(d??"")+s[c+1]),this._$AH[c]=d}r&&!n&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Z=class extends M{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}},Q=class extends M{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}},tt=class extends M{constructor(e,t,i,n,s){super(e,t,i,n,s),this.type=5}_$AI(e,t=this){if((e=k(this,e,t,0)??h)===w)return;let i=this._$AH,n=e===h&&i!==h||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==h&&(i===h||n);n&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},et=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){k(this,e)}},Gt={M:vt,P:x,A:$t,C:1,L:Jt,R:X,D:qt,V:k,I:R,H:M,N:Q,U:tt,B:Z,F:et},Te=bt.litHtmlPolyfillSupport;Te?.(U,R),(bt.litHtmlVersions??=[]).push("3.3.3");var Yt=(o,e,t)=>{let i=t?.renderBefore??e,n=i._$litPart$;if(n===void 0){let s=t?.renderBefore??null;i._$litPart$=n=new R(e.insertBefore(L(),s),s,void 0,t??{})}return n._$AI(o),n};var At=globalThis,b=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Yt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return w}};b._$litElement$=!0,b.finalized=!0,At.litElementHydrateSupport?.({LitElement:b});var ke=At.litElementPolyfillSupport;ke?.({LitElement:b});(At.litElementVersions??=[]).push("4.2.2");var Xt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},nt=o=>(...e)=>({_$litDirective$:o,values:e}),H=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var Zt="important",Me=" !"+Zt,ot=nt(class extends H{constructor(o){if(super(o),o.type!==Xt.ATTRIBUTE||o.name!=="style"||o.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(o){return Object.keys(o).reduce((e,t)=>{let i=o[t];return i==null?e:e+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`},"")}update(o,[e]){let{style:t}=o.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let i of this.ft)e[i]==null&&(this.ft.delete(i),i.includes("-")?t.removeProperty(i):t[i]=null);for(let i in e){let n=e[i];if(n!=null){this.ft.add(i);let s=typeof n=="string"&&n.endsWith(Me);i.includes("-")||s?t.setProperty(i,s?n.slice(0,-11):n,s?Zt:""):t[i]=n}}return w}});function P(o,e,t,i){let n=new CustomEvent(e,{detail:t,bubbles:i?.bubbles??!0,composed:i?.composed??!0});return o.dispatchEvent(n),n}function Et(o,e,t,i){if(!t||t.action==="none")return;let n=t.entity??i;switch(t.action){case"more-info":n&&P(o,"hass-more-info",{entityId:n});break;case"toggle":n&&e.callService("homeassistant","toggle",{entity_id:n});break;case"navigate":t.navigation_path&&(history.pushState(null,"",t.navigation_path),P(window,"location-changed",{replace:!1}));break;case"url":t.url_path&&window.open(t.url_path,"_blank","noopener");break;case"perform-action":case"call-service":{let s=t.perform_action??t.service;if(!s||!s.includes("."))break;let[r,a]=s.split(".",2);e.callService(r,a,t.data??t.service_data??{},t.target);break}}}var Re=500,Ct=new WeakMap;function Qt(o,e){let t={held:!1,timer:void 0};Ct.set(o,t),e&&(t.timer=window.setTimeout(()=>{t.held=!0,e()},Re))}function st(o){let e=Ct.get(o);e?.timer&&window.clearTimeout(e.timer)}function te(o){let e=Ct.get(o);return e?.held?(e.held=!1,!0):!1}var ee=o=>Math.round(o*1e3)/1e3;function rt(o,e=39.3){let t=o*Math.PI/180;return{x:ee(50+e*Math.sin(t)),y:ee(50-e*Math.cos(t))}}function ie(o,e,t=39.3){let i=rt(o,t),n=rt(e,t),s=Math.abs(e-o)>180?1:0,r=e>=o?1:0;return`M ${i.x} ${i.y} A ${t} ${t} 0 ${s} ${r} ${n.x} ${n.y}`}function ne(o,e,t,i){let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return-i/2+n*i}var He=.5;function oe({min:o,max:e,sweep:t,current:i,targets:n=[]}){let s=-t/2,r=t/2,a={track:ie(s,r),targets:[]},c=i===void 0?void 0:ne(i,o,e,t);c!==void 0&&(a.current=rt(c));let d=n.map(f=>ne(f,o,e,t));a.targets=d.map(f=>rt(f));let u,l;return d.length===1&&c!==void 0?(u=c,l=d[0]):d.length===2&&(u=Math.min(d[0],d[1]),l=Math.max(d[0],d[1])),u!==void 0&&l!==void 0&&Math.abs(l-u)>=He&&(a.fill=ie(Math.min(u,l),Math.max(u,l))),a}var se=N`
  :host {
    display: block;
  }

  ha-card {
    background: var(--climate-arc-card-bg, transparent);
    box-shadow: none;
    border: none;
    overflow: visible;
    --ha-card-background: transparent;
    --ha-card-box-shadow: none;
    --ha-card-border-width: 0px;
  }

  .wrap {
    --cac-disc: var(
      --climate-arc-card-disc,
      color-mix(in srgb, var(--card-background-color, #1c1c1c), black 40%)
    );
    --cac-track: var(
      --climate-arc-card-track,
      color-mix(in srgb, var(--primary-text-color, #e1e1e1) 11%, var(--cac-disc))
    );
    --cac-pill: var(
      --climate-arc-card-pill,
      color-mix(in srgb, var(--primary-text-color, #e1e1e1) 17%, var(--cac-disc))
    );
    --cac-pill-hover: color-mix(in srgb, var(--primary-text-color, #e1e1e1) 26%, var(--cac-disc));
    --cac-text: var(--climate-arc-card-text, var(--primary-text-color, #fff));

    position: relative;
    width: 100%;
    aspect-ratio: 1 / 1;
    container-type: inline-size;
    color: var(--cac-text);
    font-family: var(--primary-font-family, Roboto, 'Helvetica Neue', Arial, sans-serif);
    -webkit-tap-highlight-color: transparent;
    user-select: none;
  }

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .disc {
    fill: var(--cac-disc);
  }
  .track,
  .fill {
    fill: none;
    stroke-width: 6.35;
    stroke-linecap: round;
  }
  .track {
    stroke: var(--cac-track);
  }
  .dot {
    fill: #fff;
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

  /* ---------- pills (Material Design 3 connected buttons) ---------- */
  .pills {
    position: absolute;
    left: 50%;
    bottom: 13.5%;
    transform: translateX(-50%);
    display: flex;
    gap: 2.2cqw;
    height: 16cqw;
  }
  .pill {
    appearance: none;
    flex: 1 1 0;
    min-width: 0;
    height: 100%;
    margin: 0;
    padding: 0 2cqw;
    border: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4cqw;
    background: var(--cac-pill);
    color: var(--cac-text);
    font: inherit;
    font-size: 6.1cqw;
    font-weight: 500;
    line-height: 1;
    cursor: pointer;
    /* inner corners: small */
    border-radius: 1.5cqw;
    transition:
      border-radius 0.22s cubic-bezier(0.2, 0, 0, 1),
      background-color 0.15s;
  }
  .pill:first-child {
    border-top-left-radius: 8cqw;
    border-bottom-left-radius: 8cqw;
  }
  .pill:last-child {
    border-top-right-radius: 8cqw;
    border-bottom-right-radius: 8cqw;
  }
  .pill:only-child {
    border-radius: 8cqw;
  }
  .pill:hover {
    background: var(--cac-pill-hover);
  }
  /* MD3: the pressed button morphs to fully round */
  .pill:active {
    border-radius: 8cqw;
  }
  .pill:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 2px;
  }
  .pill[disabled] {
    opacity: 0.4;
    cursor: default;
  }
  .pill ha-icon {
    --mdc-icon-size: 6.7cqw;
    display: flex;
    flex: none;
    width: 6.7cqw;
    height: 6.7cqw;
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
`;var at={"card.name":"Climate Arc Card","card.description":"One thermostat gauge for all your climate entities, with per-mode customizable pills.","card.empty":"Add at least one climate entity in the card editor.","card.no_value":"--","card.more_info":"Show details","card.step_down":"Decrease","card.step_up":"Increase","editor.entities":"Climate entities (priority order)","editor.entities_help":"When several devices are on at the same time, the first one in the list wins.","editor.add_entity":"Add a climate entity","editor.priority":"Priority","editor.move_up":"Move up","editor.move_down":"Move down","editor.remove":"Remove","editor.expand":"Expand / collapse","editor.buttons_default":"default (\u2212 / +)","editor.buttons_none":"no pills","editor.buttons_count":"{n} pill(s)","editor.add_button":"Add pill","editor.customize":"Customize","editor.reset_default":"Reset to default","editor.pill":"Pill {n}","editor.no_entities":"No entities yet. Add one below.","editor.modes_title":"Pills for each mode","editor.section.scale":"Scale","editor.section.number":"Temperature text","editor.section.behavior":"Behavior","editor.section.colors":"Mode colors","editor.min":"Scale minimum (\xB0)","editor.max":"Scale maximum (\xB0)","editor.arc_angle":"Arc opening (\xB0 of sweep)","editor.font_size":"Font size (scales with the card)","editor.decimals":"Decimal digits","editor.decimals_position":"Decimals position","editor.active_when":'A device counts as "on" when',"editor.active_when.mode":'its mode is not "off"',"editor.active_when.action":"it is actually heating / cooling (hvac_action)","editor.target_modes":"Modes with a setpoint (second dot)","editor.top":"Top (superscript)","editor.bottom":"Bottom","editor.type":"Type","editor.type.setpoint_down":"Setpoint \u2212","editor.type.setpoint_up":"Setpoint +","editor.type.custom":"Custom (icon / sensor / action)","editor.icon":"Icon","editor.text":"Text","editor.entity":"Entity","editor.attribute":"Attribute (empty = state)","editor.unit":"Unit","editor.show_state":"Show the value","editor.tap_action":"Tap action","editor.hold_action":"Hold action","editor.step":"Step (\xB0)","editor.target":"Setpoint to change","editor.target.both":"Both (default)","editor.target.low":"Low","editor.target.high":"High","mode.off":"Off","mode.heat":"Heat","mode.cool":"Cool","mode.heat_cool":"Heat / Cool","mode.auto":"Auto","mode.dry":"Dry","mode.fan_only":"Fan only"},re={"card.name":"Climate Arc Card","card.description":"Un unico termostato ad arco per tutti i tuoi dispositivi climate, con pillole personalizzabili per ogni modalit\xE0.","card.empty":"Aggiungi almeno un'entit\xE0 climate dall'editor della card.","card.no_value":"--","card.more_info":"Mostra dettagli","card.step_down":"Diminuisci","card.step_up":"Aumenta","editor.entities":"Dispositivi climate (in ordine di priorit\xE0)","editor.entities_help":"Se pi\xF9 dispositivi sono accesi insieme, vince il primo della lista.","editor.add_entity":"Aggiungi un dispositivo climate","editor.priority":"Priorit\xE0","editor.move_up":"Sposta su","editor.move_down":"Sposta gi\xF9","editor.remove":"Rimuovi","editor.expand":"Espandi / comprimi","editor.buttons_default":"predefiniti (\u2212 / +)","editor.buttons_none":"nessuna pillola","editor.buttons_count":"{n} pillola/e","editor.add_button":"Aggiungi pillola","editor.customize":"Personalizza","editor.reset_default":"Ripristina predefiniti","editor.pill":"Pillola {n}","editor.no_entities":"Nessun dispositivo. Aggiungine uno qui sotto.","editor.modes_title":"Pillole per ogni modalit\xE0","editor.section.scale":"Scala","editor.section.number":"Testo della temperatura","editor.section.behavior":"Comportamento","editor.section.colors":"Colori delle modalit\xE0","editor.min":"Minimo della scala (\xB0)","editor.max":"Massimo della scala (\xB0)","editor.arc_angle":"Ampiezza dell\u2019arco (gradi)","editor.font_size":"Dimensione font (scala con la card)","editor.decimals":"Cifre decimali","editor.decimals_position":"Posizione dei decimali","editor.active_when":'Un dispositivo conta come "acceso" quando',"editor.active_when.mode":'la sua modalit\xE0 non \xE8 "off"',"editor.active_when.action":"sta davvero scaldando / raffreddando (hvac_action)","editor.target_modes":"Modalit\xE0 con temperatura impostabile (secondo pallino)","editor.top":"In alto (apice)","editor.bottom":"In basso","editor.type":"Tipo","editor.type.setpoint_down":"Temperatura impostata \u2212","editor.type.setpoint_up":"Temperatura impostata +","editor.type.custom":"Personalizzata (icona / sensore / azione)","editor.icon":"Icona","editor.text":"Testo","editor.entity":"Entit\xE0","editor.attribute":"Attributo (vuoto = stato)","editor.unit":"Unit\xE0","editor.show_state":"Mostra il valore","editor.tap_action":"Azione al tocco","editor.hold_action":"Azione tocco prolungato","editor.step":"Passo (\xB0)","editor.target":"Temperatura da modificare","editor.target.both":"Entrambe (predefinito)","editor.target.low":"Minima","editor.target.high":"Massima","mode.off":"Spento","mode.heat":"Caldo","mode.cool":"Freddo","mode.heat_cool":"Caldo / Freddo","mode.auto":"Auto","mode.dry":"Deumidifica","mode.fan_only":"Ventilazione"};function ct(o){return(o?.locale?.language??o?.language??"en").toLowerCase().startsWith("it")?"it":"en"}function p(o,e,t){let n=(ct(o)==="it"?re:at)[e]??at[e]??e;if(t)for(let[s,r]of Object.entries(t))n=n.replace(`{${s}}`,String(r));return n}function dt(o,e){let t=o?.localize?.(`component.climate.entity_component._.state.${e}`);if(t)return t;let i=`mode.${e}`;return(ct(o)==="it"?re:at)[i]??at[i]??e}var I=["off","heat","cool","heat_cool","auto","dry","fan_only"],F=["heat","cool","auto","heat_cool"];var y={min:10,max:35,arc_angle:240,font_size:100,decimals:1,decimals_position:"top",active_when:"mode"},pt={heat:"#ff8a3d",cool:"#3da5ff",heat_cool:"#9c7bff",auto:"#3ccf91",dry:"#f2c94c",fan_only:"#8fa3b8",off:"#6b6f78"};function _(o){return typeof o=="number"?o:typeof o=="string"&&o.trim()!==""?Number(o):NaN}function A(o){return typeof o=="number"&&Number.isFinite(o)}function ut(o,e,t){return Math.min(t,Math.max(e,o))}function Pe(o){let e=String(o);return e.includes("e-")?Number(e.split("e-")[1]):e.split(".")[1]?.length??0}function ae(o,e){let t=Math.round(o/e)*e;return Number(t.toFixed(Pe(e)))}function St(o,e){return typeof o=="string"&&o.trim()!==""?o:Array.isArray(o)&&o.length>=3&&o.slice(0,3).every(A)?`rgb(${o[0]}, ${o[1]}, ${o[2]})`:e}function Tt(o){let e=o.replace("#",""),t=parseInt(e.length===3?e.replace(/./g,i=>i+i):e,16);return[t>>16&255,t>>8&255,t&255]}function kt(o){if(o==null)return[];if(!Array.isArray(o))throw new Error('"entities" must be a list');let e=[];for(let t of o)typeof t=="string"&&t?e.push({entity:t}):t&&typeof t=="object"&&typeof t.entity=="string"&&t.entity&&e.push({...t});return e}function ce(o){if(!o||typeof o!="object")throw new Error("Invalid configuration");let e=A(_(o.min))?_(o.min):y.min,t=A(_(o.max))?_(o.max):y.max;if(!(t>e))throw new Error('"max" must be greater than "min"');let i=_(o.arc_angle),n=_(o.font_size),s=_(o.decimals),r={};for(let a of I)r[a]=St(o.colors?.[a],pt[a]);return{entities:kt(o.entities),min:e,max:t,arc_angle:A(i)?ut(i,90,340):y.arc_angle,font_size:A(n)&&n>0?n:y.font_size,decimals:A(s)?ut(Math.round(s),0,2):y.decimals,decimals_position:o.decimals_position==="bottom"?"bottom":y.decimals_position,active_when:o.active_when==="action"?"action":y.active_when,target_modes:Array.isArray(o.target_modes)?o.target_modes.map(String):[...F],colors:r}}var lt=["unavailable","unknown"],Oe=["idle","off"];function Ne(o,e){if(!o||lt.includes(o.state)||o.state==="off")return!1;if(e==="action"){let t=o.attributes?.hvac_action;if(typeof t=="string")return!Oe.includes(t)}return!0}function de(o,e){if(!o.entities.length)return;let t=o.entities.map((r,a)=>({index:a,entityConfig:r,stateObj:e?.states?.[r.entity]})),i=t.find(r=>Ne(r.stateObj,o.active_when));!i&&o.active_when==="action"&&(i=t.find(r=>r.stateObj&&!lt.includes(r.stateObj.state)&&r.stateObj.state!=="off")),i||(i=t.find(r=>r.stateObj&&!lt.includes(r.stateObj.state))),i||(i=t[0]);let n=i.stateObj?.state,s=n&&!lt.includes(n)?n:"off";return{...i,mode:s}}function le(o){let e=_(o?.attributes?.current_temperature);return Number.isFinite(e)?e:void 0}function Mt(o,e,t){if(!o||!t.includes(e))return{kind:"none"};let i=o.attributes??{},n=_(i.temperature),s=_(i.target_temp_low),r=_(i.target_temp_high);return Number.isFinite(s)&&Number.isFinite(r)&&(e==="heat_cool"||!Number.isFinite(n))?{kind:"range",low:s,high:r}:Number.isFinite(n)?{kind:"single",value:n}:{kind:"none"}}function ue(o,e){let t=_(o?.attributes?.target_temp_step);return Number.isFinite(t)&&t>0?t:e?.config?.unit_system?.temperature==="\xB0F"?1:.5}function pe(o,e){let[t,i=""]=o.toFixed(e).split(".");return{int:t,dec:i}}function ht(o,e){return e.includes(o)?[{type:"setpoint_down"},{type:"setpoint_up"}]:[]}function he(o,e,t){let i=o.modes?.[e];return Array.isArray(i)?i:ht(e,t)}function me(o){let e=o?.attributes?.hvac_modes;if(!Array.isArray(e)||!e.length)return[...I];let t=I.filter(s=>e.includes(s)),i=e.filter(s=>!I.includes(s));return[...t.includes("off")?t:["off",...t],...i]}function fe(o){if(o<=0)return 0;let e=26.8*o+2.2*(o-1);return Math.min(e,66)}var{I:wi}=Gt;var Be={},ge=(o,e=Be)=>o._$AH=e;var _e=nt(class extends H{constructor(){super(...arguments),this.key=h}render(o,e){return this.key=o,e}update(o,[e,t]){return e!==this.key&&(ge(o),this.key=e),t}});var Rt=["heat","cool","heat_cool","auto","dry","fan_only"],De=["min","max","arc_angle","font_size","decimals","decimals_position","active_when","target_modes"];async function Le(){if(!customElements.get("ha-form"))try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}}var ze=o=>JSON.parse(JSON.stringify(o));function Ue(o,e){return Array.isArray(o)&&o.length>=3?o.slice(0,3).map(Number):typeof o=="string"&&/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(o.trim())?Tt(o.trim()):Tt(e)}function Ie(o){let e={};for(let[t,i]of Object.entries(o))i==null||i===""||(e[t]=i);if(e.type==="custom")delete e.step,delete e.target,e.entity?e.show_state===!0&&delete e.show_state:(delete e.attribute,delete e.unit,delete e.show_state);else{for(let t of["text","entity","attribute","unit","show_state","tap_action","hold_action"])delete e[t];e.target==="both"&&delete e.target}return e}var V=class extends b{constructor(){super();this._computeLabel=t=>{if(t.title)return t.title;let i=t.name??"";return i.startsWith("color_")?dt(this.hass,i.slice(6)):p(this.hass,`editor.${i}`)};this._open=new Set,this._addKey=0}connectedCallback(){super.connectedCallback(),Le()}setConfig(t){this._config={...t,entities:kt(t.entities)}}get _targetModes(){return this._config?.target_modes??[...F]}_emit(t){this._config=t,P(this,"config-changed",{config:t})}_toggle(t){let i=new Set(this._open);i.delete(t)||i.add(t),this._open=i}_remapOpen(t){let i=new Set;for(let n of this._open){let s=/^e:(\d+)(.*)$/.exec(n);if(!s)i.add(n);else{let r=t(Number(s[1]));r!==void 0&&i.add(`e:${r}${s[2]}`)}}this._open=i}_generalData(){let t=this._config,i={min:t.min??y.min,max:t.max??y.max,arc_angle:t.arc_angle??y.arc_angle,font_size:t.font_size??y.font_size,decimals:String(t.decimals??y.decimals),decimals_position:t.decimals_position??y.decimals_position,active_when:t.active_when??y.active_when,target_modes:t.target_modes??F};for(let n of Rt)i[`color_${n}`]=Ue(t.colors?.[n],pt[n]);return i}_generalSchema(){let t=this.hass,i=(n,s)=>({value:n,label:s});return[{type:"expandable",name:"",title:p(t,"editor.section.scale"),schema:[{type:"grid",name:"",schema:[{name:"min",selector:{number:{mode:"box",step:.5}}},{name:"max",selector:{number:{mode:"box",step:.5}}}]},{name:"arc_angle",selector:{number:{min:180,max:320,step:5,mode:"slider"}}}]},{type:"expandable",name:"",title:p(t,"editor.section.number"),schema:[{name:"font_size",selector:{number:{min:40,max:160,step:1,mode:"slider"}}},{type:"grid",name:"",schema:[{name:"decimals",selector:{select:{mode:"dropdown",options:[i("0","0"),i("1","1"),i("2","2")]}}},{name:"decimals_position",selector:{select:{mode:"dropdown",options:[i("top",p(t,"editor.top")),i("bottom",p(t,"editor.bottom"))]}}}]}]},{type:"expandable",name:"",title:p(t,"editor.section.behavior"),schema:[{name:"active_when",selector:{select:{mode:"list",options:[i("mode",p(t,"editor.active_when.mode")),i("action",p(t,"editor.active_when.action"))]}}},{name:"target_modes",selector:{select:{multiple:!0,mode:"list",options:["heat","cool","heat_cool","auto","dry","fan_only"].map(n=>i(n,dt(t,n)))}}}]},{type:"expandable",name:"",title:p(t,"editor.section.colors"),schema:[{type:"grid",name:"",schema:Rt.map(n=>({name:`color_${n}`,selector:{color_rgb:{}}}))}]}]}_generalChanged(t){t.stopPropagation();let i=t.detail.value,n=this._generalData(),s={...this._config};for(let a of De){if(JSON.stringify(i[a])===JSON.stringify(n[a]))continue;let c=i[a];c==null||c===""||typeof c=="number"&&Number.isNaN(c)?delete s[a]:["min","max","arc_angle","font_size","decimals"].includes(a)?s[a]=Number(c):s[a]=c}let r={...s.colors??{}};for(let a of Rt){let c=`color_${a}`;JSON.stringify(i[c])!==JSON.stringify(n[c])&&Array.isArray(i[c])&&(r[a]=i[c])}Object.keys(r).length?s.colors=r:delete s.colors,this._emit(s)}_addEntity(t){t.stopPropagation();let i=t.detail.value?.entity;if(!i)return;let n=this._config;this._emit({...n,entities:[...n.entities,{entity:i}]}),this._open=new Set(this._open).add(`e:${n.entities.length}`),this._addKey++}_entityChanged(t,i){i.stopPropagation();let n=i.detail.value?.entity,s=this._config;if(!n||n===s.entities[t].entity)return;let r=[...s.entities];r[t]={...r[t],entity:n},this._emit({...s,entities:r})}_move(t,i){let n=this._config,s=t+i;if(s<0||s>=n.entities.length)return;let r=[...n.entities];[r[t],r[s]]=[r[s],r[t]],this._remapOpen(a=>a===t?s:a===s?t:a),this._emit({...n,entities:r})}_removeEntity(t){let i=this._config,n=i.entities.filter((s,r)=>r!==t);this._remapOpen(s=>s===t?void 0:s>t?s-1:s),this._emit({...i,entities:n})}_setButtons(t,i,n){let s=this._config,r=s.entities[t],a=(r.modes??{})[i]??ht(i,this._targetModes),c=n(ze(a)),d={...r.modes??{}};c===void 0?delete d[i]:d[i]=c;let u=[...s.entities],l={...r,modes:d};Object.keys(d).length||delete l.modes,u[t]=l,this._emit({...s,entities:u})}_buttonChanged(t,i,n,s){s.stopPropagation(),this._setButtons(t,i,r=>{let a=r[n],c=this._buttonData(a),d={...s.detail.value};d.show_state===c.show_state&&(d.show_state=a.show_state),d.type!==a.type&&delete d.icon;let u=Ie(d);return r.map((l,f)=>f===n?u:l)})}_moveButton(t,i,n,s){this._setButtons(t,i,r=>{let a=n+s;return a<0||a>=r.length||([r[n],r[a]]=[r[a],r[n]]),r})}_buttonData(t){return t.type==="custom"?{...t,show_state:t.show_state??!!t.entity}:{...t,target:t.target??"both"}}_buttonSchema(t,i){let n=this.hass,s=(a,c)=>({value:a,label:c}),r={name:"type",required:!0,selector:{select:{mode:"dropdown",options:["setpoint_down","setpoint_up","custom"].map(a=>s(a,p(n,`editor.type.${a}`)))}}};return t.type==="custom"?[r,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}}},{name:"text",selector:{text:{}}}]},{name:"entity",selector:{entity:{}}},...t.entity?[{type:"grid",name:"",schema:[{name:"attribute",selector:{attribute:{entity_id:t.entity}}},{name:"unit",selector:{text:{}}}]},{name:"show_state",selector:{boolean:{}}}]:[],{name:"tap_action",selector:{ui_action:{default_action:t.entity?"more-info":"none"}}},{name:"hold_action",selector:{ui_action:{default_action:"none"}}}]:[r,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{placeholder:t.type==="setpoint_up"?"mdi:plus":"mdi:minus"}}},{name:"step",selector:{number:{min:.1,max:5,step:.1,mode:"box"}}}]},...i==="heat_cool"||i==="auto"?[{name:"target",selector:{select:{mode:"dropdown",options:["both","low","high"].map(a=>s(a,p(n,`editor.target.${a}`)))}}}]:[]]}_icon(t,i,n,s=!1){return m`<button
      class="ib"
      type="button"
      title=${p(this.hass,i)}
      aria-label=${p(this.hass,i)}
      ?disabled=${s}
      @click=${n}
    >
      <ha-icon .icon=${t}></ha-icon>
    </button>`}render(){if(!this._config)return m``;let t=this.hass,i=this._config.entities,n=i.map(s=>s.entity);return m`
      <div class="editor">
        <div class="title">${p(t,"editor.entities")}</div>
        <div class="help">${p(t,"editor.entities_help")}</div>

        ${i.length?i.map((s,r)=>this._renderEntity(s,r,i.length)):m`<div class="help empty">${p(t,"editor.no_entities")}</div>`}

        ${_e(this._addKey,m`<ha-form
            .hass=${t}
            .data=${{}}
            .schema=${[{name:"entity",selector:{entity:{domain:"climate",exclude_entities:n}}}]}
            .computeLabel=${()=>p(t,"editor.add_entity")}
            @value-changed=${this._addEntity}
          ></ha-form>`)}

        <ha-form
          class="general"
          .hass=${t}
          .data=${this._generalData()}
          .schema=${this._generalSchema()}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._generalChanged}
        ></ha-form>
      </div>
    `}_renderEntity(t,i,n){let s=`e:${i}`,r=this._open.has(s),a=this.hass?.states[t.entity];return m`
      <div class="ecard">
        <div class="ehead">
          <span class="prio" title=${p(this.hass,"editor.priority")}>${i+1}</span>
          <ha-form
            class="grow"
            .hass=${this.hass}
            .data=${{entity:t.entity}}
            .schema=${[{name:"entity",selector:{entity:{domain:"climate"}}}]}
            .computeLabel=${this._computeLabel}
            @value-changed=${c=>this._entityChanged(i,c)}
          ></ha-form>
          ${this._icon("mdi:arrow-up","editor.move_up",()=>this._move(i,-1),i===0)}
          ${this._icon("mdi:arrow-down","editor.move_down",()=>this._move(i,1),i===n-1)}
          ${this._icon(r?"mdi:chevron-up":"mdi:chevron-down","editor.expand",()=>this._toggle(s))}
          ${this._icon("mdi:delete-outline","editor.remove",()=>this._removeEntity(i))}
        </div>
        ${r?m`<div class="modes">
              <div class="help">${p(this.hass,"editor.modes_title")}</div>
              ${me(a).map(c=>this._renderMode(t,i,c))}
            </div>`:h}
      </div>
    `}_renderMode(t,i,n){let s=this.hass,r=`e:${i}:m:${n}`,a=this._open.has(r),c=t.modes?.[n],d=St(this._config?.colors?.[n],pt[n]??"#888"),u=c===void 0?ht(n,this._targetModes).length?p(s,"editor.buttons_default"):p(s,"editor.buttons_none"):c.length?p(s,"editor.buttons_count",{n:c.length}):p(s,"editor.buttons_none");return m`
      <div class="mode">
        <button class="mhead" type="button" @click=${()=>this._toggle(r)} aria-expanded=${a}>
          <span class="cdot" style="background:${d}"></span>
          <span class="mname">${dt(s,n)}</span>
          <span class="msum">${u}</span>
          <ha-icon .icon=${a?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
        </button>
        ${a?m`<div class="mbody">
              ${c===void 0?m`<button class="btn" type="button" @click=${()=>this._setButtons(i,n,l=>l)}>
                    ${p(s,"editor.customize")}
                  </button>`:m`
                    ${c.map((l,f)=>this._renderButtonEditor(i,n,l,f,c.length))}
                    <div class="row">
                      <button
                        class="btn"
                        type="button"
                        @click=${()=>this._setButtons(i,n,l=>[...l,{type:"custom",icon:"mdi:gesture-tap"}])}
                      >
                        <ha-icon icon="mdi:plus"></ha-icon>${p(s,"editor.add_button")}
                      </button>
                      <button class="btn ghost" type="button" @click=${()=>this._setButtons(i,n,()=>{})}>
                        ${p(s,"editor.reset_default")}
                      </button>
                    </div>
                  `}
            </div>`:h}
      </div>
    `}_renderButtonEditor(t,i,n,s,r){return m`
      <div class="brow">
        <div class="bhead">
          <span class="grow">${p(this.hass,"editor.pill",{n:s+1})}</span>
          ${this._icon("mdi:arrow-up","editor.move_up",()=>this._moveButton(t,i,s,-1),s===0)}
          ${this._icon("mdi:arrow-down","editor.move_down",()=>this._moveButton(t,i,s,1),s===r-1)}
          ${this._icon("mdi:delete-outline","editor.remove",()=>this._setButtons(t,i,a=>a.filter((c,d)=>d!==s)))}
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${this._buttonData(n)}
          .schema=${this._buttonSchema(n,i)}
          .computeLabel=${this._computeLabel}
          @value-changed=${a=>this._buttonChanged(t,i,s,a)}
        ></ha-form>
      </div>
    `}};V.properties={hass:{attribute:!1},_config:{state:!0},_open:{state:!0},_addKey:{state:!0}},V.styles=N`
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
  `;customElements.get("climate-arc-card-editor")||customElements.define("climate-arc-card-editor",V);var Fe=700,Ve=5e3,j=class extends b{constructor(){super(...arguments);this._watched=[]}static getConfigElement(){return document.createElement("climate-arc-card-editor")}static getStubConfig(t){return{type:"custom:climate-arc-card",entities:Object.keys(t?.states??{}).filter(n=>n.startsWith("climate.")).slice(0,2).map(n=>({entity:n}))}}setConfig(t){this._config=ce(t);let i=new Set;for(let n of this._config.entities){i.add(n.entity);for(let s of Object.values(n.modes??{}))for(let r of s??[])r.type==="custom"&&r.entity&&i.add(r.entity)}this._watched=[...i]}getCardSize(){return 6}getGridOptions(){return{columns:6,rows:"auto",min_columns:3}}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._commitTimer),window.clearTimeout(this._clearTimer)}shouldUpdate(t){if(!this._config)return!1;if(t.has("_config")||t.has("_pending"))return!0;let i=t.get("hass");return!i||!this.hass||i.language!==this.hass.language?!0:this._watched.some(n=>i.states[n]!==this.hass.states[n])}willUpdate(t){t.has("hass")&&this._pending?.sent&&this._reconcilePending()}_reconcilePending(){let t=this._pending,i=t&&this.hass?.states[t.entityId];if(!t||!i)return;Object.entries(t.values).every(([s,r])=>Math.abs(_(i.attributes?.[s])-r)<1e-6)&&(window.clearTimeout(this._clearTimer),this._pending=void 0)}_effectiveState(t){let i=t.stateObj,n=this._pending;return!i||!n||n.entityId!==i.entity_id?i:{...i,attributes:{...i.attributes,...n.values}}}_step(t,i){let n=this._config,s=this.hass,r=this._effectiveState(t);if(!n||!s||!r)return;let a=Mt(r,t.mode,n.target_modes);if(a.kind==="none")return;let c=A(i.step)&&i.step>0?i.step:ue(r,s),d=i.type==="setpoint_up"?1:-1,u=_(r.attributes.min_temp),l=_(r.attributes.max_temp),f=E=>ut(E,Number.isFinite(u)?u:-1/0,Number.isFinite(l)?l:1/0),g=E=>f(ae(E+d*c,c)),v={};if(a.kind==="single")v.temperature=g(a.value);else{let E=i.target??"both",q=E==="high"?a.low:g(a.low),W=E==="low"?a.high:g(a.high);q>W&&(E==="low"?q=W:W=q),v.target_temp_low=q,v.target_temp_high=W}this._pending={entityId:t.entityConfig.entity,values:v,sent:!1},window.clearTimeout(this._commitTimer),window.clearTimeout(this._clearTimer),this._commitTimer=window.setTimeout(()=>this._commit(),Fe)}_commit(){let t=this._pending;!t||!this.hass||(this._pending={...t,sent:!0},this._clearTimer=window.setTimeout(()=>this._pending=void 0,Ve),Promise.resolve(this.hass.callService("climate","set_temperature",{entity_id:t.entityId,...t.values})).catch(()=>{window.clearTimeout(this._clearTimer),this._pending=void 0}))}render(){let t=this._config;if(!t.entities.length)return m`<ha-card><div class="empty">${p(this.hass,"card.empty")}</div></ha-card>`;let i=de(t,this.hass),n=this._effectiveState(i),s=le(n),r=Mt(n,i.mode,t.target_modes),a=r.kind==="single"?[r.value]:r.kind==="range"?[r.low,r.high]:[],c=oe({min:t.min,max:t.max,sweep:t.arc_angle,current:s,targets:a}),d=t.colors[i.mode]??t.colors.off,u=s===void 0?void 0:pe(s,t.decimals),l=he(i.entityConfig,i.mode,t.target_modes),f=`${n?.attributes?.friendly_name??i.entityConfig.entity}: ${u?`${u.int}${u.dec?"."+u.dec:""}`:p(this.hass,"card.no_value")}`;return m`
      <ha-card>
        <div class="wrap" style=${ot({"--cac-fs":String(t.font_size)})}>
          <svg viewBox="0 0 100 100" role="img" aria-label=${f}>
            <circle class="disc" cx="50" cy="50" r="50"></circle>
            <path class="track" d=${c.track}></path>
            ${c.fill?it`<path class="fill" d=${c.fill} style=${ot({stroke:d})}></path>`:h}
            ${c.targets.map(g=>it`<circle class="dot" cx=${g.x} cy=${g.y} r=${2}></circle>`)}
            ${c.current?it`<circle class="dot" cx=${c.current.x} cy=${c.current.y} r=${2}></circle>`:h}
          </svg>

          <div
            class="center"
            role="button"
            tabindex="0"
            aria-label=${p(this.hass,"card.more_info")}
            @click=${()=>this._moreInfo(i)}
            @keydown=${g=>(g.key==="Enter"||g.key===" ")&&this._moreInfo(i)}
          >
            ${u?m`<span class="int">${u.int}${u.dec?m`<span class="dec ${t.decimals_position}">${u.dec}</span>`:h}</span>`:m`<span class="int">${p(this.hass,"card.no_value")}</span>`}
          </div>

          ${l.length?m`<div class="pills" style=${ot({width:`${fe(l.length)}%`})}>
                ${l.map(g=>this._renderButton(g,i,r.kind!=="none"))}
              </div>`:h}
        </div>
      </ha-card>
    `}_moreInfo(t){P(this,"hass-more-info",{entityId:t.entityConfig.entity})}_renderButton(t,i,n){if(t.type==="custom")return this._renderCustom(t);let s=t.type==="setpoint_up";return m`<button
      class="pill"
      ?disabled=${!n}
      aria-label=${p(this.hass,s?"card.step_up":"card.step_down")}
      @click=${()=>this._step(i,t)}
    >
      <ha-icon .icon=${t.icon??(s?"mdi:plus":"mdi:minus")}></ha-icon>
    </button>`}_renderCustom(t){let i=this.hass,n=t.entity?i.states[t.entity]:void 0,a=[(t.show_state??!!t.entity)&&t.entity?this._valueText(t,n):"",t.text].filter(Boolean).join(" "),c=t.tap_action??(t.entity?{action:"more-info"}:void 0);return m`<button
      class="pill"
      aria-label=${a||t.icon||""}
      @click=${d=>{te(d.currentTarget)||Et(this,i,c,t.entity)}}
      @pointerdown=${d=>Qt(d.currentTarget,t.hold_action?()=>Et(this,i,t.hold_action,t.entity):void 0)}
      @pointerup=${d=>st(d.currentTarget)}
      @pointercancel=${d=>st(d.currentTarget)}
      @pointerleave=${d=>st(d.currentTarget)}
      @contextmenu=${d=>t.hold_action&&d.preventDefault()}
    >
      ${t.icon?m`<ha-icon .icon=${t.icon}></ha-icon>`:h}
      ${a?m`<span class="label">${a}</span>`:h}
    </button>`}_valueText(t,i){if(!i)return p(this.hass,"card.no_value");let n=t.attribute?i.attributes?.[t.attribute]:i.state;if(n==null)return p(this.hass,"card.no_value");let s=_(n),r;return Number.isFinite(s)?r=new Intl.NumberFormat(ct(this.hass),{maximumFractionDigits:1}).format(s):!t.attribute&&this.hass?.formatEntityState?r=this.hass.formatEntityState(i):r=String(n),r+(t.unit??"")}};j.styles=se,j.properties={hass:{attribute:!1},_config:{state:!0},_pending:{state:!0}};customElements.get("climate-arc-card")||customElements.define("climate-arc-card",j);var mt=window;mt.customCards=mt.customCards||[];mt.customCards.some(o=>o.type==="climate-arc-card")||mt.customCards.push({type:"climate-arc-card",name:"Climate Arc Card",description:p(void 0,"card.description"),preview:!0});console.info("%c CLIMATE-ARC-CARD %c v1.0.0 ","color:#fff;background:#3da5ff;font-weight:700;border-radius:3px 0 0 3px","color:#3da5ff;background:#222;font-weight:700;border-radius:0 3px 3px 0");export{j as ClimateArcCard};
