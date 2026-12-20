var wt=globalThis,Ct=wt.ShadowRoot&&(wt.ShadyCSS===void 0||wt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Xt=Symbol(),$e=new WeakMap,st=class{constructor(i,t,e){if(this._$cssResult$=!0,e!==Xt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=t}get styleSheet(){let i=this.o,t=this.t;if(Ct&&i===void 0){let e=t!==void 0&&t.length===1;e&&(i=$e.get(t)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),e&&$e.set(t,i))}return i}toString(){return this.cssText}},Et=n=>new st(typeof n=="string"?n:n+"",void 0,Xt),B=(n,...i)=>{let t=n.length===1?n[0]:i.reduce((e,o,s)=>e+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+n[s+1],n[0]);return new st(t,n,Xt)},xe=(n,i)=>{if(Ct)n.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of i){let e=document.createElement("style"),o=wt.litNonce;o!==void 0&&e.setAttribute("nonce",o),e.textContent=t.cssText,n.appendChild(e)}},Qt=Ct?n=>n:n=>n instanceof CSSStyleSheet?(i=>{let t="";for(let e of i.cssRules)t+=e.cssText;return Et(t)})(n):n;var{is:vi,defineProperty:$i,getOwnPropertyDescriptor:xi,getOwnPropertyNames:wi,getOwnPropertySymbols:Ci,getPrototypeOf:Ei}=Object,At=globalThis,we=At.trustedTypes,Ai=we?we.emptyScript:"",Si=At.reactiveElementPolyfillSupport,rt=(n,i)=>n,te={toAttribute(n,i){switch(i){case Boolean:n=n?Ai:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,i){let t=n;switch(i){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},Ee=(n,i)=>!vi(n,i),Ce={attribute:!0,type:String,converter:te,reflect:!1,useDefault:!1,hasChanged:Ee};Symbol.metadata??=Symbol("metadata"),At.litPropertyMetadata??=new WeakMap;var O=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,t=Ce){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(i,t),!t.noAccessor){let e=Symbol(),o=this.getPropertyDescriptor(i,e,t);o!==void 0&&$i(this.prototype,i,o)}}static getPropertyDescriptor(i,t,e){let{get:o,set:s}=xi(this.prototype,i)??{get(){return this[t]},set(r){this[t]=r}};return{get:o,set(r){let a=o?.call(this);s?.call(this,r),this.requestUpdate(i,a,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??Ce}static _$Ei(){if(this.hasOwnProperty(rt("elementProperties")))return;let i=Ei(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(rt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(rt("properties"))){let t=this.properties,e=[...wi(t),...Ci(t)];for(let o of e)this.createProperty(o,t[o])}let i=this[Symbol.metadata];if(i!==null){let t=litPropertyMetadata.get(i);if(t!==void 0)for(let[e,o]of t)this.elementProperties.set(e,o)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let o=this._$Eu(t,e);o!==void 0&&this._$Eh.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let t=[];if(Array.isArray(i)){let e=new Set(i.flat(1/0).reverse());for(let o of e)t.unshift(Qt(o))}else i!==void 0&&t.push(Qt(i));return t}static _$Eu(i,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(i.set(e,this[e]),delete this[e]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return xe(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,t,e){this._$AK(i,e)}_$ET(i,t){let e=this.constructor.elementProperties.get(i),o=this.constructor._$Eu(i,e);if(o!==void 0&&e.reflect===!0){let s=(e.converter?.toAttribute!==void 0?e.converter:te).toAttribute(t,e.type);this._$Em=i,s==null?this.removeAttribute(o):this.setAttribute(o,s),this._$Em=null}}_$AK(i,t){let e=this.constructor,o=e._$Eh.get(i);if(o!==void 0&&this._$Em!==o){let s=e.getPropertyOptions(o),r=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:te;this._$Em=o;let a=r.fromAttribute(t,s.type);this[o]=a??this._$Ej?.get(o)??a,this._$Em=null}}requestUpdate(i,t,e,o=!1,s){if(i!==void 0){let r=this.constructor;if(o===!1&&(s=this[i]),e??=r.getPropertyOptions(i),!((e.hasChanged??Ee)(s,t)||e.useDefault&&e.reflect&&s===this._$Ej?.get(i)&&!this.hasAttribute(r._$Eu(i,e))))return;this.C(i,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,t,{useDefault:e,reflect:o,wrapped:s},r){e&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,r??t??this[i]),s!==!0||r!==void 0)||(this._$AL.has(i)||(this.hasUpdated||e||(t=void 0),this._$AL.set(i,t)),o===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,s]of this._$Ep)this[o]=s;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[o,s]of e){let{wrapped:r}=s,a=this[o];r!==!0||this._$AL.has(o)||a===void 0||this.C(o,void 0,s,a)}}let i=!1,t=this._$AL;try{i=this.shouldUpdate(t),i?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw i=!1,this._$EM(),e}i&&this._$AE(t)}willUpdate(i){}_$AE(i){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(i){}firstUpdated(i){}};O.elementStyles=[],O.shadowRootOptions={mode:"open"},O[rt("elementProperties")]=new Map,O[rt("finalized")]=new Map,Si?.({ReactiveElement:O}),(At.reactiveElementVersions??=[]).push("2.1.2");var ie=globalThis,Ae=n=>n,St=ie.trustedTypes,Se=St?St.createPolicy("lit-html",{createHTML:n=>n}):void 0,oe="$lit$",P=`lit$${Math.random().toFixed(9).slice(2)}$`,ne="?"+P,ki=`<${ne}>`,q=document,dt=()=>q.createComment(""),ct=n=>n===null||typeof n!="object"&&typeof n!="function",se=Array.isArray,Be=n=>se(n)||typeof n?.[Symbol.iterator]=="function",ee=`[ 	
\f\r]`,at=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ke=/-->/g,Me=/>/g,V=RegExp(`>|${ee}(?:([^\\s"'>=/]+)(${ee}*=${ee}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Re=/'/g,Te=/"/g,Oe=/^(?:script|style|textarea|title)$/i,re=n=>(i,...t)=>({_$litType$:n,strings:i,values:t}),m=re(1),Bt=re(2),ao=re(3),L=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),ze=new WeakMap,j=q.createTreeWalker(q,129);function Pe(n,i){if(!se(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return Se!==void 0?Se.createHTML(i):i}var Le=(n,i)=>{let t=n.length-1,e=[],o,s=i===2?"<svg>":i===3?"<math>":"",r=at;for(let a=0;a<t;a++){let d=n[a],u,l,p=-1,f=0;for(;f<d.length&&(r.lastIndex=f,l=r.exec(d),l!==null);)f=r.lastIndex,r===at?l[1]==="!--"?r=ke:l[1]!==void 0?r=Me:l[2]!==void 0?(Oe.test(l[2])&&(o=RegExp("</"+l[2],"g")),r=V):l[3]!==void 0&&(r=V):r===V?l[0]===">"?(r=o??at,p=-1):l[1]===void 0?p=-2:(p=r.lastIndex-l[2].length,u=l[1],r=l[3]===void 0?V:l[3]==='"'?Te:Re):r===Te||r===Re?r=V:r===ke||r===Me?r=at:(r=V,o=void 0);let g=r===V&&n[a+1].startsWith("/>")?" ":"";s+=r===at?d+ki:p>=0?(e.push(u),d.slice(0,p)+oe+d.slice(p)+P+g):d+P+(p===-2?a:g)}return[Pe(n,s+(n[t]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),e]},lt=class n{constructor({strings:i,_$litType$:t},e){let o;this.parts=[];let s=0,r=0,a=i.length-1,d=this.parts,[u,l]=Le(i,t);if(this.el=n.createElement(u,e),j.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(o=j.nextNode())!==null&&d.length<a;){if(o.nodeType===1){if(o.hasAttributes())for(let p of o.getAttributeNames())if(p.endsWith(oe)){let f=l[r++],g=o.getAttribute(p).split(P),b=/([.?@])?(.*)/.exec(f);d.push({type:1,index:s,name:b[2],strings:g,ctor:b[1]==="."?Mt:b[1]==="?"?Rt:b[1]==="@"?Tt:W}),o.removeAttribute(p)}else p.startsWith(P)&&(d.push({type:6,index:s}),o.removeAttribute(p));if(Oe.test(o.tagName)){let p=o.textContent.split(P),f=p.length-1;if(f>0){o.textContent=St?St.emptyScript:"";for(let g=0;g<f;g++)o.append(p[g],dt()),j.nextNode(),d.push({type:2,index:++s});o.append(p[f],dt())}}}else if(o.nodeType===8)if(o.data===ne)d.push({type:2,index:s});else{let p=-1;for(;(p=o.data.indexOf(P,p+1))!==-1;)d.push({type:7,index:s}),p+=P.length-1}s++}}static createElement(i,t){let e=q.createElement("template");return e.innerHTML=i,e}};function K(n,i,t=n,e){if(i===L)return i;let o=e!==void 0?t._$Co?.[e]:t._$Cl,s=ct(i)?void 0:i._$litDirective$;return o?.constructor!==s&&(o?._$AO?.(!1),s===void 0?o=void 0:(o=new s(n),o._$AT(n,t,e)),e!==void 0?(t._$Co??=[])[e]=o:t._$Cl=o),o!==void 0&&(i=K(n,o._$AS(n,i.values),o,e)),i}var kt=class{constructor(i,t){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:t},parts:e}=this._$AD,o=(i?.creationScope??q).importNode(t,!0);j.currentNode=o;let s=j.nextNode(),r=0,a=0,d=e[0];for(;d!==void 0;){if(r===d.index){let u;d.type===2?u=new X(s,s.nextSibling,this,i):d.type===1?u=new d.ctor(s,d.name,d.strings,this,i):d.type===6&&(u=new zt(s,this,i)),this._$AV.push(u),d=e[++a]}r!==d?.index&&(s=j.nextNode(),r++)}return j.currentNode=q,o}p(i){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(i,e,t),t+=e.strings.length-2):e._$AI(i[t])),t++}},X=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,t,e,o){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=i,this._$AB=t,this._$AM=e,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,t=this._$AM;return t!==void 0&&i?.nodeType===11&&(i=t.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,t=this){i=K(this,i,t),ct(i)?i===h||i==null||i===""?(this._$AH!==h&&this._$AR(),this._$AH=h):i!==this._$AH&&i!==L&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):Be(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==h&&ct(this._$AH)?this._$AA.nextSibling.data=i:this.T(q.createTextNode(i)),this._$AH=i}$(i){let{values:t,_$litType$:e}=i,o=typeof e=="number"?this._$AC(i):(e.el===void 0&&(e.el=lt.createElement(Pe(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===o)this._$AH.p(t);else{let s=new kt(o,this),r=s.u(this.options);s.p(t),this.T(r),this._$AH=s}}_$AC(i){let t=ze.get(i.strings);return t===void 0&&ze.set(i.strings,t=new lt(i)),t}k(i){se(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,o=0;for(let s of i)o===t.length?t.push(e=new n(this.O(dt()),this.O(dt()),this,this.options)):e=t[o],e._$AI(s),o++;o<t.length&&(this._$AR(e&&e._$AB.nextSibling,o),t.length=o)}_$AR(i=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);i!==this._$AB;){let e=Ae(i).nextSibling;Ae(i).remove(),i=e}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},W=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,t,e,o,s){this.type=1,this._$AH=h,this._$AN=void 0,this.element=i,this.name=t,this._$AM=o,this.options=s,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=h}_$AI(i,t=this,e,o){let s=this.strings,r=!1;if(s===void 0)i=K(this,i,t,0),r=!ct(i)||i!==this._$AH&&i!==L,r&&(this._$AH=i);else{let a=i,d,u;for(i=s[0],d=0;d<s.length-1;d++)u=K(this,a[e+d],t,d),u===L&&(u=this._$AH[d]),r||=!ct(u)||u!==this._$AH[d],u===h?i=h:i!==h&&(i+=(u??"")+s[d+1]),this._$AH[d]=u}r&&!o&&this.j(i)}j(i){i===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},Mt=class extends W{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===h?void 0:i}},Rt=class extends W{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==h)}},Tt=class extends W{constructor(i,t,e,o,s){super(i,t,e,o,s),this.type=5}_$AI(i,t=this){if((i=K(this,i,t,0)??h)===L)return;let e=this._$AH,o=i===h&&e!==h||i.capture!==e.capture||i.once!==e.once||i.passive!==e.passive,s=i!==h&&(e===h||o);o&&this.element.removeEventListener(this.name,this,e),s&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},zt=class{constructor(i,t,e){this.element=i,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(i){K(this,i)}},De={M:oe,P,A:ne,C:1,L:Le,R:kt,D:Be,V:K,I:X,H:W,N:Rt,U:Tt,B:Mt,F:zt},Mi=ie.litHtmlPolyfillSupport;Mi?.(lt,X),(ie.litHtmlVersions??=[]).push("3.3.3");var He=(n,i,t)=>{let e=t?.renderBefore??i,o=e._$litPart$;if(o===void 0){let s=t?.renderBefore??null;e._$litPart$=o=new X(i.insertBefore(dt(),s),s,void 0,t??{})}return o._$AI(n),o};var ae=globalThis,$=class extends O{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=He(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return L}};$._$litElement$=!0,$.finalized=!0,ae.litElementHydrateSupport?.({LitElement:$});var Ri=ae.litElementPolyfillSupport;Ri?.({LitElement:$});(ae.litElementVersions??=[]).push("4.2.2");var Ne={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ot=n=>(...i)=>({_$litDirective$:n,values:i}),Q=class{constructor(i){}get _$AU(){return this._$AM._$AU}_$AT(i,t,e){this._$Ct=i,this._$AM=t,this._$Ci=e}_$AS(i,t){return this.update(i,t)}update(i,t){return this.render(...t)}};var Fe="important",Ti=" !"+Fe,D=Ot(class extends Q{constructor(n){if(super(n),n.type!==Ne.ATTRIBUTE||n.name!=="style"||n.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(n){return Object.keys(n).reduce((i,t)=>{let e=n[t];return e==null?i:i+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${e};`},"")}update(n,[i]){let{style:t}=n.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(i)),this.render(i);for(let e of this.ft)i[e]==null&&(this.ft.delete(e),e.includes("-")?t.removeProperty(e):t[e]=null);for(let e in i){let o=i[e];if(o!=null){this.ft.add(e);let s=typeof o=="string"&&o.endsWith(Ti);e.includes("-")||s?t.setProperty(e,s?o.slice(0,-11):o,s?Fe:""):t[e]=o}}return L}});function I(n,i,t,e){let o=new CustomEvent(i,{detail:t,bubbles:e?.bubbles??!0,composed:e?.composed??!0});return n.dispatchEvent(o),o}function G(n,i,t,e){if(!t||t.action==="none")return;let o=t.entity??e;switch(t.action){case"more-info":o&&I(n,"hass-more-info",{entityId:o});break;case"toggle":o&&i.callService("homeassistant","toggle",{entity_id:o});break;case"navigate":t.navigation_path&&(history.pushState(null,"",t.navigation_path),I(window,"location-changed",{replace:!1}));break;case"url":t.url_path&&window.open(t.url_path,"_blank","noopener");break;case"perform-action":{let s=t.perform_action;if(!s||!s.includes("."))break;let[r,a]=s.split(".",2);i.callService(r,a,t.data??{},t.target);break}}}var zi=500,de=new WeakMap;function Pt(n,i){let t={held:!1,timer:void 0};de.set(n,t),i&&(t.timer=window.setTimeout(()=>{t.held=!0,i()},zi))}function tt(n){let i=de.get(n);i?.timer&&window.clearTimeout(i.timer)}function ut(n){let i=de.get(n);return i?.held?(i.held=!1,!0):!1}var Ie=n=>Math.round(n*1e3)/1e3;function Lt(n,i=39.55){let t=n*Math.PI/180;return{x:Ie(50+i*Math.sin(t)),y:Ie(50-i*Math.cos(t))}}function Ue(n,i,t=39.55){let e=Lt(n,t),o=Lt(i,t),s=Math.abs(i-n)>180?1:0,r=i>=n?1:0;return`M ${e.x} ${e.y} A ${t} ${t} 0 ${s} ${r} ${o.x} ${o.y}`}function Ve(n,i,t,e){let o=Math.min(1,Math.max(0,(n-i)/(t-i)));return-e/2+o*e}var Bi=.5;function je({min:n,max:i,sweep:t,current:e,targets:o=[],full:s=!1}){let r=-t/2,a=t/2,d={track:Ue(r,a),targets:[]},u=e===void 0?void 0:Ve(e,n,i,t);u!==void 0&&(d.current=Lt(u));let l=o.map(g=>Ve(g,n,i,t));d.targets=l.map(g=>Lt(g));let p,f;return l.length===1&&u!==void 0?(p=u,f=l[0]):l.length===2&&(p=Math.min(l[0],l[1]),f=Math.max(l[0],l[1])),s?d.fill=d.track:p!==void 0&&f!==void 0&&Math.abs(f-p)>=Bi&&(d.fill=Ue(Math.min(p,f),Math.max(p,f))),d}var Ht=["background","disc","track","dot","target_dot","text","button","button_text"],pt={background:"#00000000",disc:"#0a0a0d",track:"#252529",dot:"#ffffff",target_dot:"#ffffff",text:"#ffffff",button:"#34343a",button_text:"#ffffff"},ht={background:"bg",disc:"disc",track:"track",dot:"dot",target_dot:"target-dot",text:"text",button:"pill",button_text:"pill-text"},et=["top_left","top_right","bottom_right","bottom_left"],Oi={width:64,height:48,font_size:17,icon_size:24,gap:6,radius:{top_left:100,top_right:100,bottom_right:100,bottom_left:100},explicit:{radius:{}}},Pi=29,Dt=35,U={enabled:!0,size:56,opacity:80},Li=300;function S(n){return`${Math.round(n/Li*100*1e4)/1e4}cqw`}function E(n){return typeof n=="number"?n:typeof n=="string"&&n.trim()!==""?Number(n):NaN}function H(n,i,t){return Math.min(t,Math.max(i,n))}var N=(n,i)=>{let t=E(n);return Number.isFinite(t)&&t>0?t:i},qe=(n,i)=>{let t=E(n);return Number.isFinite(t)&&t>=0?t:i};function R(n){if(Array.isArray(n)){if(n.length<3)return;let[o,s,r]=n.slice(0,3).map(E);if(![o,s,r].every(Number.isFinite))return;let a=n.length>=4&&Number.isFinite(E(n[3]))?H(E(n[3]),0,1):1;return{r:H(Math.round(o),0,255),g:H(Math.round(s),0,255),b:H(Math.round(r),0,255),a}}if(typeof n!="string")return;let i=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(n.trim());if(!i)return;let t=i[1];t.length<=4&&(t=t.replace(/./g,o=>o+o));let e=parseInt(t.slice(0,6),16);return{r:e>>16&255,g:e>>8&255,b:e&255,a:t.length===8?parseInt(t.slice(6),16)/255:1}}function A({r:n,g:i,b:t,a:e}){let o=r=>H(Math.round(r),0,255).toString(16).padStart(2,"0"),s=Math.round(H(e,0,1)*255);return`#${o(n)}${o(i)}${o(t)}${s>=255?"":o(s)}`}function ce(n){let i=R(n);return i?A(i):void 0}function it(n,i){let t=R(n),e=R(i);return!t||!e?n===i:A(t)===A(e)}function x(n,i){let t=R(n);return t?A(t):typeof n=="string"&&n.trim()!==""?n.trim():i}function le(n){if(typeof n=="number"||typeof n=="string"&&n.trim()!==""){let t=E(n);return Number.isFinite(t)?Object.fromEntries(et.map(e=>[e,H(t,0,100)])):{}}let i={};if(n&&typeof n=="object")for(let t of et){let e=E(n[t]);Number.isFinite(e)&&(i[t]=H(e,0,100))}return i}function ue(n,i){return{...i,...le(n)}}var Di=n=>Number.isFinite(E(n))&&E(n)>0;function Nt(n){let i=Oi;return{width:N(n.button_width,i.width),height:N(n.button_height,i.height),font_size:N(n.button_font_size,i.font_size),icon_size:N(n.button_icon_size,i.icon_size),gap:qe(n.button_gap,i.gap),radius:ue(n.button_radius,i.radius),explicit:{...Di(n.button_icon_size)?{icon_size:E(n.button_icon_size)}:{},radius:le(n.button_radius)}}}function me(n,i){if(!i)return n;let t=n.explicit.radius,e={};i.index>0&&Object.assign(e,{top_left:Dt,bottom_left:Dt}),i.index<i.count-1&&Object.assign(e,{top_right:Dt,bottom_right:Dt});let o={...n.radius};for(let r of et)e[r]!==void 0&&t[r]===void 0&&(o[r]=e[r]);let s=i.step&&n.explicit.icon_size===void 0?Pi:n.icon_size;return{...n,radius:o,icon_size:s}}function Ke(n,i,t){let e=me(n,t),o=N(i?.width,e.width),s=N(i?.height,e.height),r=ue(i?.radius,e.radius),a=Math.min(o,s)/2,d=Object.fromEntries(et.map(u=>[u,r[u]/100*a]));return{width:o,height:s,font_size:N(i?.font_size,e.font_size),icon_size:N(i?.icon_size,e.icon_size),radius:d,background:i?.background!==void 0&&x(i.background,"")||void 0,color:i?.color!==void 0&&x(i.color,"")||void 0}}var mt=["width","height","font_size","icon_size"];function ft(n,i,t,e){let o=n??{},s={};for(let a of mt)s[a]=N(o[i+a],t[a]);e&&(s.gap=qe(o[`${i}gap`],t.gap));let r=ue(o[`${i}radius`],t.radius);for(let a of et)s[`radius_${a}`]=r[a];return s}function pe(n,i,t,e,o){let s={...n},r=o?[...mt,"gap"]:[...mt];for(let d of r){if(t[d]===e[d])continue;let u=E(t[d]);Number.isFinite(u)&&(d==="gap"?u>=0:u>0)?s[i+d]=u:delete s[i+d]}let a={...le(s[`${i}radius`])};for(let d of et){let u=`radius_${d}`;if(t[u]===e[u])continue;let l=E(t[u]);Number.isFinite(l)?a[d]=H(l,0,100):delete a[d]}return Object.keys(a).length?s[`${i}radius`]=a:delete s[`${i}radius`],s}function he(n,i,t,e=!1){let o={...n};for(let s of[...mt,"radius",...t?["gap"]:[]])delete o[i+s];return e&&(delete o.background,delete o.color),o}function Ft(n,i,t){if(!n)return!1;let e=[...mt,"gap","radius"].map(o=>i+o);return t&&e.push("background","color"),e.some(o=>n[o]!==void 0)}var F=n=>Et(`var(--cac-${ht[n]}, var(--arco-climate-card-${ht[n]}, ${pt[n]}))`),We=B`
  :host {
    display: block;
    height: 100%;
  }

  ha-card {
    display: block;
    height: 100%;
    box-sizing: border-box;
    background: ${F("background")};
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
    color: ${F("text")};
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
    fill: ${F("disc")};
  }
  .track,
  .fill {
    fill: none;
    stroke-width: 6.25;
    stroke-linecap: round;
  }
  .track {
    stroke: ${F("track")};
  }
  .dot {
    fill: ${F("dot")};
  }
  .tdot {
    fill: ${F("target_dot")};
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
    color: ${F("text")};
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
    background-color: ${F("button")};
    color: ${F("button_text")};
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
`;var It={"card.modes.name":"Arco Modes Selector","card.modes.description":"A bar with buttons to select hvac mode: a menu picks the device when several offer the same mode.","editor.m.entity":"Climate entity","editor.m.name":"Name in the menu","editor.m.icon":"Icon","editor.m.tap_action":"Tap action","editor.m.hold_action":"Hold action","editor.m.modes":"Buttons","editor.m.button_width":"Button width","editor.m.button_height":"Button height","editor.m.button_gap":"Gap between buttons","editor.m.bar_padding":"Bar padding","editor.m.icon_size":"Icon size","editor.m.menu_font_size":"Menu text size","editor.m.entities_help":"The menus list the devices in this order. Only one device can be on at a time.","editor.m.device_help":"Name, icon and actions of this device in the menus.","editor.m.modes_help":"Pick the hvac modes that get a button.","editor.m.buttons_title":"What each button looks like and does","editor.m.tap_button_help":"Empty = sets the mode (opens the menu when several devices have it). The off button switches all devices off.","editor.m.tap_item_help":"Empty = sets the mode of the button that opened the menu.","editor.m.button_width_help":"Empty = automatic: the bar fills the card with 5 buttons, shorter with fewer, narrower buttons with more.","editor.m.sizes_help":"Sizes are in px.","editor.m.section.modes":"Modes","editor.m.section.sizes":"Sizes","editor.m.colors_bar":"Bar and buttons","editor.m.colors_menu":"Menu","editor.m.colors_modes":"Active button, per mode","editor.m.color.background":"Card background","editor.m.color.bar":"Bar","editor.m.color.icon":"Icons","editor.m.color.icon_active":"Icon of the active button","editor.m.color.menu":"Menu background","editor.m.color.menu_text":"Menu text","editor.m.color.menu_icon":"Menu icons","editor.m.color.menu_selected":"Selected item","editor.m.color.menu_selected_text":"Selected item text","editor.m.border_title":"Border","editor.m.border":"Show a border around the bar","editor.m.border_width":"Border thickness","editor.m.color.border":"Border color","card.name":"Arco Thermostat","card.description":"One thermostat card for all your climate entities, with per-mode customizations.","card.empty":"Add at least one climate entity in the card editor.","card.no_value":"--","card.more_info":"Show details","card.step_down":"Decrease","card.step_up":"Increase","editor.section.devices":"Devices","editor.entities_help":"Climate devices in priority order: when several are on at the same time, the first one in the list is displayed.","editor.add_entity":"Add a climate entity","editor.priority":"Priority","editor.move_up":"Move up","editor.move_down":"Move down","editor.remove":"Remove","editor.expand":"Options","editor.buttons_default":"default (\u2212 / +)","editor.buttons_none":"no buttons","editor.buttons_count":"{n} button(s)","editor.add_button":"Add button","editor.customize":"Customize","editor.reset_default":"Reset to default","editor.pill":"Button {n}","editor.no_entities":"No entities yet. Add one below.","editor.modes_title":"Modes","editor.section.arc":"Arc","editor.mode_scale":"Arc limits for this mode","editor.mode_scale_help":"A mode without its own limits uses the card defaults.","editor.scale_use_global":"Use the default limits","editor.section.number":"Ambient temperature","editor.section.colors":"Styles and colors","editor.sensor":"Temperature sensor","editor.sensor_help":"Source of the current temperature. Leave empty to use the active entity.","editor.temperature_entity":"Temperature entity","editor.temperature_attribute":"Attribute (empty = state)","editor.section.size":"Size and space","editor.section.glow":"Glow","editor.section.buttons":"Buttons style","editor.max_size":"Maximum size (0 = fill the available space)","editor.padding":"Empty space around the card","editor.glow":"Show the colored glow behind the card","editor.glow_size":"Glow size","editor.glow_opacity":"Glow opacity","editor.customized":"customized","editor.restore_default":"Restore default","editor.restore_all_colors":"Restore all default colors","editor.opacity":"Opacity","editor.inherit":"Use the general style","editor.inherit_all":"Use the general style for everything","editor.pill_style":"Buttons style (size, corners, colors)","editor.pill_style_help":"What you change here overrides the general buttons style.","editor.style_help":"Sizes are in px for a 300 px wide card and scale with the card.","editor.colors_help":"Pick the color and its transparency.","editor.colors_components":"Card components:","editor.colors_modes":"Mode colors","editor.color.background":"Card background","editor.color.disc":"Main circle","editor.color.track":"Arc background","editor.color.dot":"Ambient temperature dot","editor.color.target_dot":"Target temperature dot","editor.color.text":"Temperature text","editor.color.button":"Button background","editor.color.button_text":"Button text and icon","editor.style.width":"Width (grows if the content needs it)","editor.style.height":"Height","editor.style.font_size":"Font size","editor.style.icon_size":"Icon size","editor.style.gap":"Gap between buttons","editor.style.radius_top_left":"Top-left corner","editor.style.radius_top_right":"Top-right corner","editor.style.radius_bottom_left":"Bottom-left corner","editor.style.radius_bottom_right":"Bottom-right corner","editor.min":"Min (\xB0)","editor.max":"Max (\xB0)","editor.arc_angle":"Arc size","editor.font_size":"Font size","editor.decimals":"Decimals shown","editor.decimals_position":"Decimals position","editor.target_modes":"Modes with a setpoint (second dot):","editor.top":"Top","editor.bottom":"Bottom","editor.type":"Type","editor.type.setpoint_down":"Setpoint \u2212","editor.type.setpoint_up":"Setpoint +","editor.type.custom":"Custom (icon / sensor / action)","editor.icon":"Icon","editor.text":"Text","editor.entity":"Entity","editor.attribute":"Attribute (empty = state)","editor.unit":"Unit","editor.show_state":"Show the value","editor.tap_action":"Tap action","editor.hold_action":"Hold action","editor.step":"Step (\xB0)","editor.target":"Setpoint to change","editor.target.both":"Both (default)","editor.target.low":"Low","editor.target.high":"High","mode.off":"Off","mode.heat":"Heat","mode.cool":"Cool","mode.heat_cool":"Heat / Cool","mode.auto":"Auto","mode.dry":"Dry","mode.fan_only":"Fan only"},Ge={"card.modes.name":"Arco Selettore Modalit\xE0","card.modes.description":"Una barra con selettori per ogni modalit\xE0 hvac: un menu permette di scegliere il dispositivo quando pi\xF9 entit\xE0 hanno la stessa modalit\xE0.","editor.m.entity":"Dispositivo climate","editor.m.name":"Nome nel menu","editor.m.icon":"Icona","editor.m.tap_action":"Azione al tocco","editor.m.hold_action":"Azione al tocco prolungato","editor.m.modes":"Pulsanti","editor.m.button_width":"Larghezza pulsanti","editor.m.button_height":"Altezza pulsanti","editor.m.button_gap":"Distanza tra i pulsanti","editor.m.bar_padding":"Margine interno della barra","editor.m.icon_size":"Dimensione icone","editor.m.menu_font_size":"Dimensione testo del menu","editor.m.entities_help":"I menu elencano i dispositivi in quest'ordine. Pu\xF2 essere acceso un solo dispositivo alla volta.","editor.m.device_help":"Nome, icona e azioni di questo dispositivo nei menu.","editor.m.modes_help":"Scegli le modalit\xE0 hvac che hanno un pulsante.","editor.m.buttons_title":"Aspetto e azioni di ogni pulsante","editor.m.tap_button_help":"Vuoto = imposta la modalit\xE0 (apre il menu se pi\xF9 dispositivi la hanno). Il pulsante off spegne tutti i dispositivi.","editor.m.tap_item_help":"Vuoto = imposta la modalit\xE0 del pulsante che ha aperto il menu.","editor.m.button_width_help":"Vuoto = automatica: con 5 pulsanti la barra riempie la card, con meno \xE8 pi\xF9 corta, con pi\xF9 i pulsanti si restringono.","editor.m.sizes_help":"Le dimensioni sono in px.","editor.m.section.modes":"Modalit\xE0","editor.m.section.sizes":"Dimensioni","editor.m.colors_bar":"Barra e pulsanti","editor.m.colors_menu":"Menu","editor.m.colors_modes":"Pulsante attivo, per modalit\xE0","editor.m.color.background":"Sfondo della card","editor.m.color.bar":"Barra","editor.m.color.icon":"Icone","editor.m.color.icon_active":"Icona del pulsante attivo","editor.m.color.menu":"Sfondo del menu","editor.m.color.menu_text":"Testo del menu","editor.m.color.menu_icon":"Icone del menu","editor.m.color.menu_selected":"Elemento selezionato","editor.m.color.menu_selected_text":"Testo dell'elemento selezionato","editor.m.border_title":"Bordo","editor.m.border":"Mostra un bordo attorno alla barra","editor.m.border_width":"Spessore del bordo","editor.m.color.border":"Colore del bordo","card.name":"Arco Termostato","card.description":"Un unico termostato per tutti i tuoi dispositivi climate, personalizzabile per ogni modalit\xE0.","card.empty":"Aggiungi almeno un'entit\xE0 climate dall'editor della card.","card.no_value":"--","card.more_info":"Mostra dettagli","card.step_down":"Diminuisci","card.step_up":"Aumenta","editor.section.devices":"Dispositivi","editor.entities_help":"Dispositivi climate in ordine di priorit\xE0: se pi\xF9 dispositivi sono accesi contemporaneamente, viene visualizzato il primo della lista.","editor.add_entity":"Aggiungi un dispositivo climate","editor.priority":"Priorit\xE0","editor.move_up":"Sposta su","editor.move_down":"Sposta gi\xF9","editor.remove":"Rimuovi","editor.expand":"Opzioni","editor.buttons_default":"predefiniti (\u2212 / +)","editor.buttons_none":"nessuna pulsante","editor.buttons_count":"{n} pulsante/i","editor.add_button":"Aggiungi pulsante","editor.customize":"Personalizza","editor.reset_default":"Ripristina predefiniti","editor.pill":"Pulsante {n}","editor.no_entities":"Nessun dispositivo. Aggiungine uno qui sotto.","editor.modes_title":"Modalit\xE0","editor.section.arc":"Arco","editor.mode_scale":"Limiti dell'arco per questa modalit\xE0","editor.mode_scale_help":"Una modalit\xE0 senza limiti propri usa quelli predefiniti della card.","editor.scale_use_global":"Usa i limiti predefiniti","editor.section.number":"Temperatura ambiente","editor.section.colors":"Stile e colori","editor.sensor":"Sensore temperatura","editor.sensor_help":"Sensore di temperatura generale. Se lasciato vuoto usa l'entit\xE0 attiva.","editor.temperature_entity":"Sensore di temperatura","editor.temperature_attribute":"Attributo (vuoto = stato)","editor.section.size":"Dimensioni","editor.section.glow":"Glow","editor.section.buttons":"Stile dei pulsanti","editor.max_size":"Dimensione massima ( 0 = riempi lo spazio disponibile)","editor.padding":"Spazio vuoto intorno al termostato","editor.glow":"Mostra il glow dietro al termostato","editor.glow_size":"Dimensione del glow","editor.glow_opacity":"Opacit\xE0 del glow","editor.customized":"personalizzato","editor.restore_default":"Ripristina predefinito","editor.restore_all_colors":"Ripristina i colori predefiniti","editor.opacity":"Opacit\xE0","editor.inherit":"Usa lo stile generale","editor.inherit_all":"Usa lo stile generale per tutto","editor.pill_style":"Stile del pulsante","editor.pill_style_help":"Ci\xF2 che modifichi qui sostituisce lo stile generale dei pulsanti.","editor.style_help":"Le misure sono in px per una card larga 300 px e scalano con la card","editor.colors_help":"Scegli colori e trasparenze","editor.colors_components":"Componenti del termostato","editor.colors_modes":"Colori delle modalit\xE0","editor.color.background":"Sfondo della card","editor.color.disc":"Cerchio","editor.color.track":"Sfondo arco","editor.color.dot":"Pallino temperatura ambiente","editor.color.target_dot":"Pallino temperatura impostata","editor.color.text":"Testo temperatura ambiente","editor.color.button":"Sfondo pulsanti","editor.color.button_text":"Testo e icone pulsanti","editor.style.width":"Larghezza (si allarga se serve)","editor.style.height":"Altezza","editor.style.font_size":"Dimensione testo","editor.style.icon_size":"Dimensione icona","editor.style.gap":"Distanza tra i pulsanti","editor.style.radius_top_left":"Angolo alto sinistra","editor.style.radius_top_right":"Angolo alto destra","editor.style.radius_bottom_left":"Angolo basso sinistra","editor.style.radius_bottom_right":"Angolo basso destra","editor.min":"Minimo","editor.max":"Massimo","editor.arc_angle":"Ampiezza dell\u2019arco","editor.font_size":"Dimensione testo","editor.decimals":"Cifre decimali","editor.decimals_position":"Posizione dei decimali","editor.target_modes":"Modalit\xE0 con temperatura impostabile (secondo pallino):","editor.top":"In alto","editor.bottom":"In basso","editor.type":"Tipo","editor.type.setpoint_down":"Temperatura impostata \u2212","editor.type.setpoint_up":"Temperatura impostata +","editor.type.custom":"Personalizzata (icona / sensore / azione)","editor.icon":"Icona","editor.text":"Testo","editor.entity":"Entit\xE0","editor.attribute":"Attributo (vuoto = stato)","editor.unit":"Unit\xE0","editor.show_state":"Mostra il valore","editor.tap_action":"Azione al tocco","editor.hold_action":"Azione tocco prolungato","editor.step":"Passo (\xB0)","editor.target":"Temperatura da modificare","editor.target.both":"Entrambe (predefinito)","editor.target.low":"Minima","editor.target.high":"Massima","mode.off":"Spento","mode.heat":"Caldo","mode.cool":"Freddo","mode.heat_cool":"Caldo / Freddo","mode.auto":"Auto","mode.dry":"Deumidifica","mode.fan_only":"Ventilazione"};function Ut(n){return(n?.locale?.language??n?.language??"en").toLowerCase().startsWith("it")?"it":"en"}function c(n,i,t){let o=(Ut(n)==="it"?Ge:It)[i]??It[i]??i;if(t)for(let[s,r]of Object.entries(t))o=o.replace(`{${s}}`,String(r));return o}function T(n,i){let t=n?.localize?.(`component.climate.entity_component._.state.${i}`);if(t)return t;let e=`mode.${i}`;return(Ut(n)==="it"?Ge:It)[e]??It[e]??i}var gt=["off","heat","cool","heat_cool","auto","dry","fan_only"],_t=["heat","cool","auto","heat_cool"];var C={min:16,max:28,arc_angle:235,font_size:87,decimals:1,decimals_position:"top"},Y={heat:"#E86243",cool:"#3DA5FF",heat_cool:"#9C7BFF",auto:"#DEBA40",dry:"#36997B",fan_only:"#8FA3B8",off:"#6B6F78"};function _(n){return typeof n=="number"?n:typeof n=="string"&&n.trim()!==""?Number(n):NaN}function w(n){return typeof n=="number"&&Number.isFinite(n)}function ot(n,i,t){return Math.min(t,Math.max(i,n))}function Hi(n){let i=String(n);return i.includes("e-")?Number(i.split("e-")[1]):i.split(".")[1]?.length??0}function Ye(n,i){let t=Math.round(n/i)*i;return Number(t.toFixed(Hi(i)))}function fe(n){if(n==null)return[];if(!Array.isArray(n))throw new Error('"entities" must be a list');let i=[];for(let t of n)typeof t=="string"&&t?i.push({entity:t}):t&&typeof t=="object"&&typeof t.entity=="string"&&t.entity&&i.push({...t});return i}function Je(n,i,t){let e=i?.scale?.[t],o=_(e?.min),s=_(e?.max),r=w(o)?o:n.min,a=w(s)?s:n.max;return a>r?{min:r,max:a}:{min:n.min,max:n.max}}function Ze(n){if(!n||typeof n!="object")throw new Error("Invalid configuration");let i=w(_(n.min))?_(n.min):C.min,t=w(_(n.max))?_(n.max):C.max;if(!(t>i))throw new Error('"max" must be greater than "min"');let e=_(n.arc_angle),o=_(n.font_size),s=_(n.decimals),r={};for(let b of gt)r[b]=x(n.colors?.[b],Y[b]);let a={};for(let b of Ht){let y=x(n.colors?.[b],"");y&&(a[b]=y)}let d=typeof n.temperature_entity=="string"?n.temperature_entity.trim():"",u=typeof n.temperature_attribute=="string"?n.temperature_attribute.trim():"",l=_(n.glow_size),p=_(n.glow_opacity),f=_(n.max_size),g=_(n.padding);return{entities:fe(n.entities),temperature_entity:d||void 0,temperature_attribute:d&&u?u:void 0,min:i,max:t,arc_angle:w(e)?ot(e,90,340):C.arc_angle,font_size:w(o)&&o>0?o:C.font_size,decimals:w(s)?ot(Math.round(s),0,2):C.decimals,decimals_position:n.decimals_position==="bottom"?"bottom":C.decimals_position,target_modes:Array.isArray(n.target_modes)?n.target_modes.map(String):[..._t],glow:{enabled:n.glow===void 0?U.enabled:n.glow!==!1&&String(n.glow)!=="false",size:w(l)&&l>=0?l:U.size,opacity:w(p)?ot(p,0,100):U.opacity},max_size:w(f)&&f>0?f:0,padding:w(g)?ot(g,0,40):0,button:Nt(n),colors:r,ui_colors:a}}var Vt=["unavailable","unknown"],Ni=["idle","off"];function Xe(n){if(!n||Vt.includes(n.state)||n.state==="off")return!1;let i=n.attributes?.hvac_action;return typeof i=="string"?!Ni.includes(i):!0}function Qe(n,i){if(!n.entities.length)return;let t=n.entities.map((r,a)=>({index:a,entityConfig:r,stateObj:i?.states?.[r.entity]})),e=t.find(r=>Xe(r.stateObj));e||(e=t.find(r=>r.stateObj&&!Vt.includes(r.stateObj.state)&&r.stateObj.state!=="off")),e||(e=t.find(r=>r.stateObj&&!Vt.includes(r.stateObj.state))),e||(e=t[0]);let o=e.stateObj?.state,s=o&&!Vt.includes(o)?o:"off";return{...e,mode:s}}function Fi(n){let i=_(n?.attributes?.current_temperature);return Number.isFinite(i)?i:void 0}function Ii(n,i){if(!n)return;let t;if(i)t=n.attributes?.[i];else{let o=n.entity_id?.split(".")[0];o==="climate"?t=n.attributes?.current_temperature:o==="weather"?t=n.attributes?.temperature:t=n.state}let e=_(t);return Number.isFinite(e)?e:void 0}function ti(n,i,t){return n.temperature_entity?Ii(i?.states?.[n.temperature_entity],n.temperature_attribute):Fi(t?.stateObj)}function ei(n,i){return n.glow.enabled&&n.glow.opacity>0&&!!i&&Xe(i.stateObj)}function ge(n,i,t){if(!n||!t.includes(i))return{kind:"none"};let e=n.attributes??{},o=_(e.temperature),s=_(e.target_temp_low),r=_(e.target_temp_high);return Number.isFinite(s)&&Number.isFinite(r)&&(i==="heat_cool"||!Number.isFinite(o))?{kind:"range",low:s,high:r}:Number.isFinite(o)?{kind:"single",value:o}:{kind:"none"}}function ii(n,i){let t=_(n?.attributes?.target_temp_step);return Number.isFinite(t)&&t>0?t:i?.config?.unit_system?.temperature==="\xB0F"?1:.5}function oi(n,i){let[t,e=""]=n.toFixed(i).split(".");return{int:t,dec:e}}function jt(n,i){return i.includes(n)?[{type:"setpoint_down"},{type:"setpoint_up"}]:[]}function ni(n,i,t){let e=n.modes?.[i];return Array.isArray(e)?e:jt(i,t)}function si(n){let i=n?.attributes?.hvac_modes;if(!Array.isArray(i)||!i.length)return[...gt];let t=gt.filter(s=>i.includes(s)),e=i.filter(s=>!gt.includes(s));return[...t.includes("off")?t:["off",...t],...e]}var{I:Fo}=De;var Ui={},ri=(n,i=Ui)=>n._$AH=i;var qt=Ot(class extends Q{constructor(){super(...arguments),this.key=h}render(n,i){return this.key=n,i}update(n,[i,t]){return i!==this.key&&(ri(n),this.key=i),t}});var bt=class extends ${constructor(){super(),this.label="",this.value="#000000",this.overridden=!1,this.resetLabel="Restore default",this.alphaLabel="Opacity"}_emit(i){this.dispatchEvent(new CustomEvent("color-changed",{detail:{value:i}}))}_rgba(){return R(this.value)??{r:0,g:0,b:0,a:1}}_onPicker(i){let t=R(i.target.value);t&&this._emit(A({...t,a:this._rgba().a}))}_onAlpha(i){let t=Number(i.target.value)/100;Number.isFinite(t)&&this._emit(A({...this._rgba(),a:t}))}_onText(i){let t=i.target,e=t.value.trim();/^[0-9a-f]{3,8}$/i.test(e)&&(e=`#${e}`);let o=R(e);if(!o){t.value=this._display(),t.classList.add("bad"),window.setTimeout(()=>t.classList.remove("bad"),600);return}this._emit(A(o))}_display(){let i=R(this.value);return i?A(i):this.value??""}render(){let i=R(this.value),t=this._rgba(),e=A({...t,a:1}),o=Math.round(t.a*100);return m`
      <div class="cf">
        <span class="lbl">${this.label}</span>
        <div class="ctl">
          <label class="sw" style="--c:${i?A(t):this.value}">
            <input type="color" .value=${e} aria-label=${this.label} @input=${this._onPicker} />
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
            style="--c:${A({...t,a:1})}"
            @input=${this._onAlpha}
          />
          <span class="pct">${o}%</span>
          ${this.overridden?m`<button
                class="rst"
                type="button"
                title=${this.resetLabel}
                aria-label=${this.resetLabel}
                @click=${()=>this.dispatchEvent(new CustomEvent("color-reset"))}
              >
                <ha-icon icon="mdi:restore"></ha-icon>
              </button>`:m`<span class="rst-space"></span>`}
        </div>
      </div>
    `}};bt.properties={label:{type:String},value:{type:String},overridden:{type:Boolean},resetLabel:{type:String},alphaLabel:{type:String}},bt.styles=B`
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
  `;customElements.get("arco-climate-color-field")||customElements.define("arco-climate-color-field",bt);var Vi=B`
    :host {
      display: block;
    }
    .editor {
      display: flex;
      flex-direction: column;
      gap: 24px; /* same spacing as between ha-form's own expandable sections */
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

    .inactive {
      opacity: 0.45;
      pointer-events: none;
    }

    .shead {
      display: flex;
      align-items: center;
      gap: 10px;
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
  `,z=class extends ${constructor(){super(),this._open=new Set}_toggle(i){let t=new Set(this._open);t.delete(i)||t.add(i),this._open=t}_icon(i,t,e,o=!1){return m`<button
      class="ib"
      type="button"
      title=${c(this.hass,t)}
      aria-label=${c(this.hass,t)}
      ?disabled=${o}
      @click=${e}
    >
      <ha-icon .icon=${i}></ha-icon>
    </button>`}_section(i,t,e,o,s){let r=this._open.has(i);return m`
      <ha-expansion-panel
        outlined
        .expanded=${r}
        @expanded-changed=${a=>{a.stopPropagation(),a.detail.expanded!==this._open.has(i)&&this._toggle(i)}}
      >
        ${s?m`<ha-icon slot="leading-icon" .icon=${s}></ha-icon>`:h}
        <div slot="header" class="shead" role="heading" aria-level="3">
          <span class="grow">${t}</span>
          ${o?m`<span class="badge">${o}</span>`:h}
        </div>
        <div class="sbody">${e()}</div>
      </ha-expansion-panel>
    `}};z.properties={hass:{attribute:!1},_open:{state:!0}},z.styles=Vi;var _e=["heat","cool","heat_cool","auto","dry","fan_only"],be=["background","disc","track","dot","target_dot","text","button","button_text"],di=["arc_angle","font_size","decimals","max_size","padding","glow_size","glow_opacity"],ji=[...di,"decimals_position","target_modes","glow"],ai={max_size:0,padding:0,glow:!0};async function qi(){if(!customElements.get("ha-form"))try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}}var Ki=n=>JSON.parse(JSON.stringify(n));function Wi(n){let i={};for(let[t,e]of Object.entries(n))e==null||e===""||(i[t]=e);if(i.type==="custom")delete i.step,delete i.target,i.entity?i.show_state===!0&&delete i.show_state:(delete i.attribute,delete i.unit,delete i.show_state);else{for(let t of["text","entity","attribute","unit","show_state","tap_action","hold_action"])delete i[t];i.target==="both"&&delete i.target}return i}var Kt=class extends z{constructor(){super();this._styleLabel=t=>t.title??c(this.hass,`editor.style.${t.name??""}`);this._computeHelper=t=>t.name==="temperature_entity"?c(this.hass,"editor.sensor_help"):"";this._computeLabel=t=>t.title?t.title:c(this.hass,`editor.${t.name??""}`);this._open=new Set(["s:devices"]),this._addKey=0}connectedCallback(){super.connectedCallback(),qi()}setConfig(t){this._config={...t,entities:fe(t.entities)}}get _targetModes(){return this._config?.target_modes??[..._t]}_emit(t){this._config=t,I(this,"config-changed",{config:t})}_remapOpen(t){let e=new Set;for(let o of this._open){let s=/^e:(\d+)(.*)$/.exec(o);if(!s)e.add(o);else{let r=t(Number(s[1]));r!==void 0&&e.add(`e:${r}${s[2]}`)}}this._open=e}_sensorSchema(){let t=this._config?.temperature_entity;return[{name:"temperature_entity",selector:{entity:{domain:["sensor","climate","weather","input_number","number"]}}},...t?[{name:"temperature_attribute",selector:{attribute:{entity_id:t}}}]:[]]}_applySensor(t,e){let o=this._config,s=typeof e.temperature_entity=="string"?e.temperature_entity:"";if(s!==(o.temperature_entity??""))s?t.temperature_entity=s:delete t.temperature_entity,delete t.temperature_attribute;else{let r=typeof e.temperature_attribute=="string"?e.temperature_attribute:"";r&&s?t.temperature_attribute=r:delete t.temperature_attribute}}_generalData(){let t=this._config;return{temperature_entity:t.temperature_entity??"",temperature_attribute:t.temperature_attribute??"",arc_angle:t.arc_angle??C.arc_angle,font_size:t.font_size??C.font_size,decimals:String(t.decimals??C.decimals),decimals_position:t.decimals_position??C.decimals_position,target_modes:t.target_modes??_t,max_size:t.max_size??0,padding:t.padding??0,glow:t.glow??U.enabled,glow_size:t.glow_size??U.size,glow_opacity:t.glow_opacity??U.opacity}}_generalSchema(){let t=this.hass,e=(o,s)=>({value:o,label:s});return[{type:"expandable",name:"",icon:"mdi:looks",title:c(t,"editor.section.arc"),schema:[{name:"arc_angle",selector:{number:{min:180,max:320,step:5,mode:"slider"}}},{name:"target_modes",selector:{select:{multiple:!0,mode:"list",options:["heat","cool","heat_cool","auto","dry","fan_only"].map(o=>e(o,T(t,o)))}}}]},{type:"expandable",name:"",icon:"mdi:thermometer",title:c(t,"editor.section.number"),schema:[...this._sensorSchema(),{name:"font_size",selector:{number:{min:30,max:160,step:1,mode:"slider"}}},{type:"grid",name:"",schema:[{name:"decimals",selector:{select:{mode:"dropdown",options:[e("0","0"),e("1","1"),e("2","2")]}}},{name:"decimals_position",selector:{select:{mode:"dropdown",options:[e("top",c(t,"editor.top")),e("bottom",c(t,"editor.bottom"))]}}}]}]},{type:"expandable",name:"",icon:"mdi:open-in-new",title:c(t,"editor.section.size"),schema:[{name:"max_size",selector:{number:{min:0,max:1200,step:10,mode:"box",unit_of_measurement:"px"}}},{name:"padding",selector:{number:{min:0,max:40,step:1,mode:"slider",unit_of_measurement:"%"}}}]},{type:"expandable",name:"",icon:"mdi:blur",title:c(t,"editor.section.glow"),schema:[{name:"glow",selector:{boolean:{}}},{name:"glow_size",selector:{number:{min:0,max:150,step:1,mode:"slider"}}},{name:"glow_opacity",selector:{number:{min:0,max:100,step:1,mode:"slider",unit_of_measurement:"%"}}}]}]}_generalChanged(t){t.stopPropagation();let e=t.detail.value,o=this._generalData(),s={...this._config};this._applySensor(s,e);for(let r of ji){if(JSON.stringify(e[r])===JSON.stringify(o[r]))continue;let a=e[r];if(a==null||a===""||typeof a=="number"&&Number.isNaN(a)){delete s[r];continue}di.includes(r)&&(a=Number(a)),r in ai&&a===ai[r]?delete s[r]:s[r]=a}this._emit(s)}_styleSchema(t){let e=(o,s,r)=>({name:o,selector:{number:{min:s,max:r,step:1,mode:"box"}}});return[{type:"grid",name:"",schema:[e("width",16,240),e("height",16,160)]},{type:"grid",name:"",schema:[e("font_size",6,80),e("icon_size",6,100)]},...t?[e("gap",0,80)]:[],{type:"grid",name:"",schema:[e("radius_top_left",0,100),e("radius_top_right",0,100),e("radius_bottom_left",0,100),e("radius_bottom_right",0,100)]}]}get _buttonBase(){return Nt(this._config??{})}_pillBase(t,e,o){return me(this._buttonBase,{index:e,count:o,step:t.type!=="custom"})}_buttonsStyleChanged(t){t.stopPropagation();let e=this._config,o=ft(e,"button_",this._buttonBase,!0);this._emit(pe(e,"button_",t.detail.value,o,!0))}_colorEntry(t){let o={...Y,...pt}[t]??"#000000",s=this._config?.colors?.[t];return{value:s===void 0?o:ce(s)??x(s,o),overridden:s!==void 0&&!it(s,o)}}_colorChanged(t,e){let o={...Y,...pt},s={...this._config?.colors??{}};e===void 0||it(e,o[t])?delete s[t]:s[t]=e;let r={...this._config};Object.keys(s).length?r.colors=s:delete r.colors,this._emit(r)}_resetColors(){let t={...this._config};delete t.colors,this._emit(t)}_resetButtonsStyle(){this._emit(he(this._config,"button_",!0))}_colorField(t,e){let{value:o,overridden:s}=this._colorEntry(t);return m`<arco-climate-color-field
      .label=${e}
      .value=${o}
      .overridden=${s}
      .resetLabel=${c(this.hass,"editor.restore_default")}
      .alphaLabel=${c(this.hass,"editor.opacity")}
      @color-changed=${r=>this._colorChanged(t,r.detail.value)}
      @color-reset=${()=>this._colorChanged(t,void 0)}
    ></arco-climate-color-field>`}_renderButtonsStyle(){let t=this.hass,e=this._config;return m`
      <div class="help">${c(t,"editor.style_help")}</div>
      <ha-form
        .hass=${t}
        .data=${ft(e,"button_",this._buttonBase,!0)}
        .schema=${this._styleSchema(!0)}
        .computeLabel=${this._styleLabel}
        @value-changed=${this._buttonsStyleChanged}
      ></ha-form>
      ${Ft(e,"button_",!1)?m`<div class="row">
            <button class="btn ghost" type="button" @click=${()=>this._resetButtonsStyle()}>
              <ha-icon icon="mdi:restore"></ha-icon>${c(t,"editor.restore_default")}
            </button>
          </div>`:h}
    `}_renderColors(){let t=this.hass,e=[...be,..._e].some(o=>this._colorEntry(o).overridden);return m`
      <div class="help">${c(t,"editor.colors_help")}</div>
      <div class="subtitle">${c(t,"editor.colors_components")}</div>
      ${be.map(o=>this._colorField(o,c(t,`editor.color.${o}`)))}
      <div class="subtitle">${c(t,"editor.colors_modes")}</div>
      ${_e.map(o=>this._colorField(o,T(t,o)))}
      ${e?m`<div class="row">
            <button class="btn ghost" type="button" @click=${()=>this._resetColors()}>
              <ha-icon icon="mdi:restore"></ha-icon>${c(t,"editor.restore_all_colors")}
            </button>
          </div>`:h}
    `}_addEntity(t){t.stopPropagation();let e=t.detail.value?.entity;if(!e)return;let o=this._config;this._emit({...o,entities:[...o.entities,{entity:e}]}),this._open=new Set(this._open).add(`e:${o.entities.length}`),this._addKey++}_entityChanged(t,e){e.stopPropagation();let o=e.detail.value?.entity,s=this._config;if(!o||o===s.entities[t].entity)return;let r=[...s.entities];r[t]={...r[t],entity:o},this._emit({...s,entities:r})}_move(t,e){let o=this._config,s=t+e;if(s<0||s>=o.entities.length)return;let r=[...o.entities];[r[t],r[s]]=[r[s],r[t]],this._remapOpen(a=>a===t?s:a===s?t:a),this._emit({...o,entities:r})}_removeEntity(t){let e=this._config,o=e.entities.filter((s,r)=>r!==t);this._remapOpen(s=>s===t?void 0:s>t?s-1:s),this._emit({...e,entities:o})}_setButtons(t,e,o){let s=this._config,r=s.entities[t],a=(r.modes??{})[e]??jt(e,this._targetModes),d=o(Ki(a)),u={...r.modes??{}};d===void 0?delete u[e]:u[e]=d;let l=[...s.entities],p={...r,modes:u};Object.keys(u).length||delete p.modes,l[t]=p,this._emit({...s,entities:l})}_buttonChanged(t,e,o,s){s.stopPropagation(),this._setButtons(t,e,r=>{let a=r[o],d=this._buttonData(a),u={...s.detail.value};u.show_state===d.show_state&&(u.show_state=a.show_state),u.type!==a.type&&delete u.icon;let l=Wi(u);return r.map((p,f)=>f===o?l:p)})}_closePillPanels(t,e){let o=`e:${t}:m:${e}:p:`;this._open=new Set([...this._open].filter(s=>!s.startsWith(o)))}_moveButton(t,e,o,s){this._closePillPanels(t,e),this._setButtons(t,e,r=>{let a=o+s;return a<0||a>=r.length||([r[o],r[a]]=[r[a],r[o]]),r})}_buttonData(t){return t.type==="custom"?{...t,show_state:t.show_state??!!t.entity}:{...t,target:t.target??"both"}}_buttonSchema(t,e){let o=this.hass,s=(a,d)=>({value:a,label:d}),r={name:"type",required:!0,selector:{select:{mode:"dropdown",options:["setpoint_down","setpoint_up","custom"].map(a=>s(a,c(o,`editor.type.${a}`)))}}};return t.type==="custom"?[r,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}}},{name:"text",selector:{text:{}}}]},{name:"entity",selector:{entity:{}}},...t.entity?[{type:"grid",name:"",schema:[{name:"attribute",selector:{attribute:{entity_id:t.entity}}},{name:"unit",selector:{text:{}}}]},{name:"show_state",selector:{boolean:{}}}]:[],{name:"tap_action",selector:{ui_action:{default_action:t.entity?"more-info":"none"}}},{name:"hold_action",selector:{ui_action:{default_action:"none"}}}]:[r,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{placeholder:t.type==="setpoint_up"?"mdi:plus":"mdi:minus"}}},{name:"step",selector:{number:{min:.1,max:5,step:.1,mode:"box"}}}]},...e==="heat_cool"||e==="auto"?[{name:"target",selector:{select:{mode:"dropdown",options:["both","low","high"].map(a=>s(a,c(o,`editor.target.${a}`)))}}}]:[]]}render(){if(!this._config)return m``;let t=this.hass,e=this._config.entities,o=e.map(s=>s.entity);return m`
      <div class="editor">
        ${this._section("s:devices",c(t,"editor.section.devices"),()=>m`
            <div class="help">${c(t,"editor.entities_help")}</div>

            ${e.length?e.map((s,r)=>this._renderEntity(s,r,e.length)):m`<div class="help empty">${c(t,"editor.no_entities")}</div>`}

            ${qt(this._addKey,m`<ha-form
                .hass=${t}
                .data=${{}}
                .schema=${[{name:"entity",selector:{entity:{domain:"climate",exclude_entities:o}}}]}
                .computeLabel=${()=>c(t,"editor.add_entity")}
                @value-changed=${this._addEntity}
              ></ha-form>`)}
          `,void 0,"mdi:thermostat")}

        <ha-form
          class="general"
          .hass=${t}
          .data=${this._generalData()}
          .schema=${this._generalSchema()}
          .computeLabel=${this._computeLabel}
          .computeHelper=${this._computeHelper}
          @value-changed=${this._generalChanged}
        ></ha-form>

        ${this._section("s:buttons",c(t,"editor.section.buttons"),()=>this._renderButtonsStyle(),Ft(this._config,"button_",!1)?c(t,"editor.customized"):void 0,"mdi:button-pointer")}
        ${this._section("s:colors",c(t,"editor.section.colors"),()=>this._renderColors(),[...be,..._e].some(s=>this._colorEntry(s).overridden)?c(t,"editor.customized"):void 0,"mdi:palette")}
      </div>
    `}_renderEntity(t,e,o){let s=`e:${e}`,r=this._open.has(s),a=this.hass?.states[t.entity];return m`
      <div class="ecard">
        <div class="ehead">
          <span class="prio" title=${c(this.hass,"editor.priority")}>${e+1}</span>
          <ha-form
            class="grow"
            .hass=${this.hass}
            .data=${{entity:t.entity}}
            .schema=${[{name:"entity",selector:{entity:{domain:"climate"}}}]}
            .computeLabel=${this._computeLabel}
            @value-changed=${d=>this._entityChanged(e,d)}
          ></ha-form>
          ${this._icon("mdi:arrow-up","editor.move_up",()=>this._move(e,-1),e===0)}
          ${this._icon("mdi:arrow-down","editor.move_down",()=>this._move(e,1),e===o-1)}
          ${this._icon(r?"mdi:chevron-up":"mdi:chevron-down","editor.expand",()=>this._toggle(s))}
          ${this._icon("mdi:delete-outline","editor.remove",()=>this._removeEntity(e))}
        </div>
        ${r?m`<div class="modes">
              <div class="help">${c(this.hass,"editor.modes_title")}</div>
              ${si(a).map(d=>this._renderMode(t,e,d))}
            </div>`:h}
      </div>
    `}_scaleData(t,e){let o=t.scale?.[e],s=this._config;return{min:o?.min??s.min??C.min,max:o?.max??s.max??C.max}}_scaleChanged(t,e,o){o.stopPropagation();let s=this._config,r=s.entities[t],a=this._scaleData(r,e),d={...r.scale??{}},u={...d[e]??{}};for(let f of["min","max"]){let g=o.detail.value[f];if(g===a[f])continue;let b=typeof g=="number"?g:Number(g);g==null||g===""||!Number.isFinite(b)?delete u[f]:u[f]=b}Object.keys(u).length?d[e]=u:delete d[e];let l={...r,scale:d};Object.keys(d).length||delete l.scale;let p=[...s.entities];p[t]=l,this._emit({...s,entities:p})}_resetScale(t,e){let o=this._config,s=o.entities[t],r={...s.scale??{}};delete r[e];let a={...s,scale:r};Object.keys(r).length||delete a.scale;let d=[...o.entities];d[t]=a,this._emit({...o,entities:d})}_renderScale(t,e,o){let s=this.hass,r=t.scale?.[o];return m`
      <div class="subtitle">${c(s,"editor.mode_scale")}</div>
      <div class="help">${c(s,"editor.mode_scale_help")}</div>
      <ha-form
        .hass=${s}
        .data=${this._scaleData(t,o)}
        .schema=${[{type:"grid",name:"",schema:[{name:"min",selector:{number:{mode:"box",step:.5}}},{name:"max",selector:{number:{mode:"box",step:.5}}}]}]}
        .computeLabel=${this._computeLabel}
        @value-changed=${a=>this._scaleChanged(e,o,a)}
      ></ha-form>
      ${r?m`<div class="row">
            <button class="btn ghost" type="button" @click=${()=>this._resetScale(e,o)}>
              <ha-icon icon="mdi:restore"></ha-icon>${c(s,"editor.scale_use_global")}
            </button>
          </div>`:h}
    `}_renderMode(t,e,o){let s=this.hass,r=`e:${e}:m:${o}`,a=this._open.has(r),d=t.modes?.[o],u=x(this._config?.colors?.[o],Y[o]??"#888"),l=d===void 0?jt(o,this._targetModes).length?c(s,"editor.buttons_default"):c(s,"editor.buttons_none"):d.length?c(s,"editor.buttons_count",{n:d.length}):c(s,"editor.buttons_none");return m`
      <div class="mode">
        <button class="mhead" type="button" @click=${()=>this._toggle(r)} aria-expanded=${a}>
          <span class="cdot" style="background:${u}"></span>
          <span class="mname">${T(s,o)}</span>
          <span class="msum">${l}</span>
          <ha-icon .icon=${a?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
        </button>
        ${a?m`<div class="mbody">
              ${this._renderScale(t,e,o)}
              ${d===void 0?m`<button class="btn" type="button" @click=${()=>this._setButtons(e,o,p=>p)}>
                    ${c(s,"editor.customize")}
                  </button>`:m`
                    ${d.map((p,f)=>this._renderButtonEditor(e,o,p,f,d.length))}
                    <div class="row">
                      <button
                        class="btn"
                        type="button"
                        @click=${()=>this._setButtons(e,o,p=>[...p,{type:"custom",icon:"mdi:gesture-tap"}])}
                      >
                        <ha-icon icon="mdi:plus"></ha-icon>${c(s,"editor.add_button")}
                      </button>
                      <button class="btn ghost" type="button" @click=${()=>this._setButtons(e,o,()=>{})}>
                        ${c(s,"editor.reset_default")}
                      </button>
                    </div>
                  `}
            </div>`:h}
      </div>
    `}_renderButtonEditor(t,e,o,s,r){return m`
      <div class="brow">
        <div class="bhead">
          <span class="grow">${c(this.hass,"editor.pill",{n:s+1})}</span>
          ${this._icon("mdi:arrow-up","editor.move_up",()=>this._moveButton(t,e,s,-1),s===0)}
          ${this._icon("mdi:arrow-down","editor.move_down",()=>this._moveButton(t,e,s,1),s===r-1)}
          ${this._icon("mdi:delete-outline","editor.remove",()=>{this._closePillPanels(t,e),this._setButtons(t,e,a=>a.filter((d,u)=>u!==s))})}
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${this._buttonData(o)}
          .schema=${this._buttonSchema(o,e)}
          .computeLabel=${this._computeLabel}
          @value-changed=${a=>this._buttonChanged(t,e,s,a)}
        ></ha-form>
        ${this._renderPillStyle(t,e,o,s,r)}
      </div>
    `}_pillStyleChanged(t,e,o,s){s.stopPropagation(),this._setButtons(t,e,r=>{let a=r[o],d=ft(a,"",this._pillBase(r[o],o,r.length),!1),u=pe(a,"",s.detail.value,d,!1);return r.map((l,p)=>p===o?u:l)})}_pillColorChanged(t,e,o,s,r){this._setButtons(t,e,a=>a.map((d,u)=>{if(u!==o)return d;let l={...d};return r===void 0?delete l[s]:l[s]=r,l}))}_resetPillStyle(t,e,o){this._setButtons(t,e,s=>s.map((r,a)=>a===o?he(r,"",!1,!0):r))}_renderPillStyle(t,e,o,s,r){let a=this.hass,d=o,u=Ft(d,"",!0),l=(p,f,g)=>{let b=this._colorEntry(g).value,y=d[p];return m`<arco-climate-color-field
        .label=${c(a,f)}
        .value=${y===void 0?b:ce(y)??x(y,b)}
        .overridden=${y!==void 0}
        .resetLabel=${c(a,"editor.inherit")}
        .alphaLabel=${c(a,"editor.opacity")}
        @color-changed=${k=>this._pillColorChanged(t,e,s,p,k.detail.value)}
        @color-reset=${()=>this._pillColorChanged(t,e,s,p,void 0)}
      ></arco-climate-color-field>`};return this._section(`e:${t}:m:${e}:p:${s}`,c(a,"editor.pill_style"),()=>m`
        <div class="help">${c(a,"editor.pill_style_help")}</div>
        <ha-form
          .hass=${a}
          .data=${ft(d,"",this._pillBase(o,s,r),!1)}
          .schema=${this._styleSchema(!1)}
          .computeLabel=${this._styleLabel}
          @value-changed=${p=>this._pillStyleChanged(t,e,s,p)}
        ></ha-form>
        ${l("background","editor.color.button","button")}
        ${l("color","editor.color.button_text","button_text")}
        ${u?m`<div class="row">
              <button class="btn ghost" type="button" @click=${()=>this._resetPillStyle(t,e,s)}>
                <ha-icon icon="mdi:restore"></ha-icon>${c(a,"editor.inherit_all")}
              </button>
            </div>`:h}
      `,u?c(a,"editor.customized"):void 0)}};Kt.properties={...z.properties,_config:{state:!0},_addKey:{state:!0}};customElements.get("arco-climate-editor")||customElements.define("arco-climate-editor",Kt);var yt=["off","cool","heat","heat_cool","auto","dry","fan_only"],Wt=["off","cool","heat","dry","fan_only"],Gt={off:"mdi:power",cool:"mdi:snowflake",heat:"mdi:heat-wave",heat_cool:"mdi:sun-snowflake-variant",auto:"mdi:thermostat-auto",dry:"mdi:water-percent",fan_only:"mdi:fan"},v={button_height:36,button_gap:8,bar_padding:8,icon_size:24,menu_font_size:14,border_width:1},Gi=5;var nt={background:"#00000000",bar:"#24252E",icon:"#E5E4F0",icon_active:"#E5E4F0",menu:"#121318",menu_text:"#E5E4F0",menu_icon:"#E5E4F0",menu_selected:"#EDCFFF",menu_selected_text:"#5A446B",border:"#242529",...Y,off:"#121318"},J=n=>{let i=typeof n=="number"?n:typeof n=="string"&&n.trim()!==""?Number(n):NaN;return Number.isFinite(i)&&i>0?i:void 0},ci=n=>!!n&&typeof n=="object"&&typeof n.action=="string";function ye(n){if(n==null)return[];if(!Array.isArray(n))throw new Error('"entities" must be a list');let i=[];for(let t of n)typeof t=="string"&&t?i.push({entity:t}):t&&typeof t=="object"&&typeof t.entity=="string"&&t.entity&&i.push({...t});return i}function li(n){if(!n||typeof n!="object")throw new Error("Invalid configuration");let i=new Set(yt),t=Array.isArray(n.modes)?n.modes.filter((s,r,a)=>i.has(s)&&a.indexOf(s)===r):[],e={};for(let[s,r]of Object.entries(n.buttons??{}))!i.has(s)||!r||typeof r!="object"||(e[s]={...typeof r.icon=="string"&&r.icon?{icon:r.icon}:{},...ci(r.tap_action)?{tap_action:r.tap_action}:{},...ci(r.hold_action)?{hold_action:r.hold_action}:{}});let o={};for(let[s,r]of Object.entries(nt))o[s]=x(n.colors?.[s],r);return{type:n.type,entities:ye(n.entities),modes:t.length?t:[...Wt],buttons:e,button_width:J(n.button_width),button_height:J(n.button_height)??v.button_height,button_gap:J(n.button_gap)??v.button_gap,bar_padding:J(n.bar_padding)??v.bar_padding,icon_size:J(n.icon_size)??v.icon_size,menu_font_size:J(n.menu_font_size)??v.menu_font_size,border:n.border===!0,border_width:J(n.border_width)??v.border_width,colors:o}}function ui(n){return n.bar_padding+(n.border?n.border_width:0)}function mi(n,i,t){let e=Math.max(n,Gi);return{subtract:2*i+(e-1)*t,divide:e}}function pi(n,i,t,e=0,o=8){let r=(n.left+n.right)/2-i.width/2;r=Math.min(r,t.width-o-i.width),r=Math.max(r,o);let a=n.bottom+e,d=a+i.height+o<=t.height,u=n.top-e-i.height,l=!d&&u>=o;return{left:r,top:l?u:a,above:l}}var Yi=["unavailable","unknown"];function Ji(n,i){let t=!!i&&!Yi.includes(i.state),e=i?.attributes?.hvac_modes,o=i?.attributes?.friendly_name;return{config:n,id:n.entity,name:n.name||typeof o=="string"&&o||n.entity,state:i?.state??"unavailable",available:t,on:t&&i.state!=="off",modes:t&&Array.isArray(e)?e.filter(s=>typeof s=="string"):[]}}function ve(n,i){return n.entities.map(t=>Ji(t,i?.states[t.entity]))}function Zi(n,i,t){return t!=="off"&&n.some(e=>e.on&&e.id!==i.id)}function hi(n){return n.filter(i=>i.on&&i.modes.includes("off")).map(i=>i.id)}function Xi(n,i,t){let e=i.filter(r=>r.modes.includes(t)).map(r=>({device:r,selected:r.state===t,disabled:Zi(i,r,t)})),o=e.length===0?"none":t==="off"?"all":e.length===1?"direct":"menu",s;if(t==="off"){let r=i.filter(a=>a.available);s=r.length>0&&r.every(a=>!a.on)}else s=e.some(r=>r.selected);return{mode:t,icon:n.buttons[t]?.icon??Gt[t]??"mdi:thermostat",active:s,items:e,kind:o,disabled:e.length===0||e.every(r=>r.disabled)}}function fi(n,i){let t=ve(n,i);return n.modes.map(e=>Xi(n,t,e))}function gi(n){return[...new Set(n.entities.map(i=>i.entity))]}var _i=["button_width","button_height","button_gap","bar_padding","icon_size","menu_font_size"],Qi=["background","bar","icon","icon_active"],to=["menu","menu_text","menu_icon","menu_selected","menu_selected_text"];function bi(n){let i={};for(let[t,e]of Object.entries(n))e==null||e===""||(i[t]=e);return i}var Yt=class extends z{constructor(){super();this._label=t=>t.title?t.title:c(this.hass,`editor.m.${t.name??""}`);this._helperFor=t=>e=>e.name==="tap_action"?c(this.hass,t==="button"?"editor.m.tap_button_help":"editor.m.tap_item_help"):e.name==="button_width"?c(this.hass,"editor.m.button_width_help"):"";this._open=new Set(["s:devices"]),this._addKey=0}setConfig(t){this._config={...t,entities:ye(t.entities)}}_emit(t){this._config=t,I(this,"config-changed",{config:t})}get _modes(){return this._config?.modes?.length?this._config.modes:[...Wt]}_addEntity(t){t.stopPropagation();let e=t.detail.value?.entity;if(!e)return;let o=this._config;this._emit({...o,entities:[...o.entities,{entity:e}]}),this._open=new Set(this._open).add(`e:${o.entities.length}`),this._addKey++}_setEntities(t){this._emit({...this._config,entities:t})}_closeDevicePanels(){this._open=new Set([...this._open].filter(t=>!t.startsWith("e:")))}_move(t,e){let o=[...this._config.entities],s=t+e;s<0||s>=o.length||([o[t],o[s]]=[o[s],o[t]],this._closeDevicePanels(),this._setEntities(o))}_remove(t){this._closeDevicePanels(),this._setEntities(this._config.entities.filter((e,o)=>o!==t))}_entityChanged(t,e){e.stopPropagation();let o=e.detail.value?.entity,s=[...this._config.entities];!o||o===s[t].entity||(s[t]={...s[t],entity:o},this._setEntities(s))}_deviceChanged(t,e){e.stopPropagation();let o=[...this._config.entities];o[t]=bi({...e.detail.value,entity:e.detail.value.entity||o[t].entity}),this._setEntities(o)}_renderDevice(t,e,o){let s=this.hass,r=`e:${e}`,a=this._open.has(r);return m`
      <div class="ecard">
        <div class="ehead">
          <span class="prio" title=${c(s,"editor.priority")}>${e+1}</span>
          <ha-form
            class="grow"
            .hass=${s}
            .data=${{entity:t.entity}}
            .schema=${[{name:"entity",selector:{entity:{domain:"climate"}}}]}
            .computeLabel=${this._label}
            @value-changed=${d=>this._entityChanged(e,d)}
          ></ha-form>
          ${this._icon("mdi:arrow-up","editor.move_up",()=>this._move(e,-1),e===0)}
          ${this._icon("mdi:arrow-down","editor.move_down",()=>this._move(e,1),e===o-1)}
          ${this._icon(a?"mdi:chevron-up":"mdi:chevron-down","editor.expand",()=>this._toggle(r))}
          ${this._icon("mdi:delete-outline","editor.remove",()=>this._remove(e))}
        </div>
        ${a?m`<div class="modes">
              <div class="help">${c(s,"editor.m.device_help")}</div>
              ${this._form(t,[{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"tap_action",selector:{ui_action:{default_action:"none"}}},{name:"hold_action",selector:{ui_action:{default_action:"none"}}}],d=>this._deviceChanged(e,d),"item")}
            </div>`:h}
      </div>
    `}_form(t,e,o,s="button"){return m`<ha-form
      .hass=${this.hass}
      .data=${t}
      .schema=${e}
      .computeLabel=${this._label}
      .computeHelper=${this._helperFor(s)}
      @value-changed=${o}
    ></ha-form>`}_modesChanged(t){t.stopPropagation();let e=t.detail.value.modes??[],o=yt.filter(r=>e.includes(r)),s={...this._config};o.length===0||o.join()===Wt.join()?delete s.modes:s.modes=o,this._emit(s)}_buttonChanged(t,e){e.stopPropagation();let o={...this._config},s={...o.buttons??{}},r=bi(e.detail.value);Object.keys(r).length?s[t]=r:delete s[t],Object.keys(s).length?o.buttons=s:delete o.buttons,this._emit(o)}_resetButton(t){let e={...this._config},o={...e.buttons??{}};delete o[t],Object.keys(o).length?e.buttons=o:delete e.buttons,this._emit(e)}_renderModes(){let t=this.hass,e=o=>({value:o,label:T(t,o)});return m`
      <div class="help">${c(t,"editor.m.modes_help")}</div>
      <ha-form
        .hass=${t}
        .data=${{modes:this._modes}}
        .schema=${[{name:"modes",selector:{select:{multiple:!0,mode:"list",options:yt.map(e)}}}]}
        .computeLabel=${this._label}
        @value-changed=${o=>this._modesChanged(o)}
      ></ha-form>
      <div class="subtitle">${c(t,"editor.m.buttons_title")}</div>
      ${this._modes.map(o=>this._renderMode(o))}
    `}_renderMode(t){let e=this.hass,o=`m:${t}`,s=this._open.has(o),r=this._config?.buttons?.[t]??{},a=Object.keys(r).length>0,d=x(this._config?.colors?.[t],nt[t]);return m`
      <div class="mode">
        <button class="mhead" type="button" aria-expanded=${s} @click=${()=>this._toggle(o)}>
          <span class="cdot" style="background:${d}"></span>
          <ha-icon .icon=${r.icon??Gt[t]}></ha-icon>
          <span class="mname">${T(e,t)}</span>
          <span class="msum">${a?c(e,"editor.customized"):""}</span>
          <ha-icon .icon=${s?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
        </button>
        ${s?m`<div class="mbody">
              ${this._form(r,[{name:"icon",selector:{icon:{placeholder:Gt[t]}}},{name:"tap_action",selector:{ui_action:{default_action:"none"}}},{name:"hold_action",selector:{ui_action:{default_action:"none"}}}],u=>this._buttonChanged(t,u),"button")}
              ${a?m`<div class="row">
                    <button class="btn ghost" type="button" @click=${()=>this._resetButton(t)}>
                      <ha-icon icon="mdi:restore"></ha-icon>${c(e,"editor.restore_default")}
                    </button>
                  </div>`:h}
            </div>`:h}
      </div>
    `}_sizesData(){let t=this._config??{};return{button_width:t.button_width,button_height:t.button_height??v.button_height,button_gap:t.button_gap??v.button_gap,bar_padding:t.bar_padding??v.bar_padding,icon_size:t.icon_size??v.icon_size,menu_font_size:t.menu_font_size??v.menu_font_size}}_sizesChanged(t){t.stopPropagation();let e={...this._config};for(let o of _i){let s=t.detail.value[o],r=typeof s=="number"?s:Number(s),a=v[o];s==null||s===""||!Number.isFinite(r)||r<=0||r===a?delete e[o]:e[o]=r}this._emit(e)}_renderSizes(){let t=(e,o,s)=>({name:e,selector:{number:{min:o,max:s,step:1,mode:"box",unit_of_measurement:"px"}}});return m`
      <div class="help">${c(this.hass,"editor.m.sizes_help")}</div>
      ${this._form(this._sizesData(),[{type:"grid",name:"",schema:[t("button_width",16,400),t("button_height",16,160)]},{type:"grid",name:"",schema:[t("button_gap",0,60),t("bar_padding",0,60)]},{type:"grid",name:"",schema:[t("icon_size",8,80),t("menu_font_size",8,40)]}],e=>this._sizesChanged(e))}
    `}_colorEntry(t){let e=nt[t]??"#000000",o=this._config?.colors?.[t];return{value:x(o,e),overridden:o!==void 0&&!it(o,e)}}_colorChanged(t,e){let o={...this._config?.colors??{}};e===void 0||it(e,nt[t])?delete o[t]:o[t]=e;let s={...this._config};Object.keys(o).length?s.colors=o:delete s.colors,this._emit(s)}_colorField(t,e){let{value:o,overridden:s}=this._colorEntry(t);return m`<arco-climate-color-field
      .label=${e}
      .value=${o}
      .overridden=${s}
      .resetLabel=${c(this.hass,"editor.restore_default")}
      .alphaLabel=${c(this.hass,"editor.opacity")}
      @color-changed=${r=>this._colorChanged(t,r.detail.value)}
      @color-reset=${()=>this._colorChanged(t,void 0)}
    ></arco-climate-color-field>`}_borderToggled(t){t.stopPropagation();let e={...this._config};t.detail.value.border?e.border=!0:delete e.border,this._emit(e)}_borderWidthChanged(t){t.stopPropagation();let e={...this._config},o=t.detail.value.border_width,s=typeof o=="number"?o:Number(o);o==null||o===""||!Number.isFinite(s)||s<=0||s===v.border_width?delete e.border_width:e.border_width=s,this._emit(e)}_renderBorder(){let t=this.hass,e=this._config;return m`
      <div class="subtitle">${c(t,"editor.m.border_title")}</div>
      ${this._form({border:!!e?.border},[{name:"border",selector:{boolean:{}}}],o=>this._borderToggled(o))}
      <div class=${e?.border?"":"inactive"}>
        ${this._form({border_width:e?.border_width??v.border_width},[{name:"border_width",selector:{number:{min:1,max:20,step:1,mode:"box",unit_of_measurement:"px"}}}],o=>this._borderWidthChanged(o))}
        ${this._colorField("border",c(t,"editor.m.color.border"))}
      </div>
    `}_borderCustom(){return!!this._config?.border||this._config?.border_width!==void 0}_anyColor(){return Object.keys(nt).some(t=>this._colorEntry(t).overridden)}_renderColors(){let t=this.hass;return m`
      <div class="help">${c(t,"editor.colors_help")}</div>
      ${this._renderBorder()}
      <div class="subtitle">${c(t,"editor.m.colors_bar")}</div>
      ${Qi.map(e=>this._colorField(e,c(t,`editor.m.color.${e}`)))}
      <div class="subtitle">${c(t,"editor.m.colors_menu")}</div>
      ${to.map(e=>this._colorField(e,c(t,`editor.m.color.${e}`)))}
      <div class="subtitle">${c(t,"editor.m.colors_modes")}</div>
      ${yt.map(e=>this._colorField(e,T(t,e)))}
      ${this._anyColor()?m`<div class="row">
            <button class="btn ghost" type="button" @click=${()=>this._resetColors()}>
              <ha-icon icon="mdi:restore"></ha-icon>${c(t,"editor.restore_all_colors")}
            </button>
          </div>`:h}
    `}_resetColors(){let t={...this._config};delete t.colors,this._emit(t)}render(){if(!this._config||!this.hass)return m``;let t=this.hass,e=this._config.entities,o=e.map(a=>a.entity),s=_i.some(a=>this._config[a]!==void 0),r=!!this._config.modes||Object.keys(this._config.buttons??{}).length>0;return m`
      <div class="editor">
        ${this._section("s:devices",c(t,"editor.section.devices"),()=>m`
            <div class="help">${c(t,"editor.m.entities_help")}</div>
            ${e.length?e.map((a,d)=>this._renderDevice(a,d,e.length)):m`<div class="help empty">${c(t,"editor.no_entities")}</div>`}
            ${qt(this._addKey,m`<ha-form
                .hass=${t}
                .data=${{}}
                .schema=${[{name:"entity",selector:{entity:{domain:"climate",exclude_entities:o}}}]}
                .computeLabel=${()=>c(t,"editor.add_entity")}
                @value-changed=${a=>this._addEntity(a)}
              ></ha-form>`)}
          `,void 0,"mdi:thermostat")}
        ${this._section("s:modes",c(t,"editor.m.section.modes"),()=>this._renderModes(),r?c(t,"editor.customized"):void 0,"mdi:gesture-tap-button")}
        ${this._section("s:sizes",c(t,"editor.m.section.sizes"),()=>this._renderSizes(),s?c(t,"editor.customized"):void 0,"mdi:open-in-new")}
        ${this._section("s:colors",c(t,"editor.section.colors"),()=>this._renderColors(),this._anyColor()||this._borderCustom()?c(t,"editor.customized"):void 0,"mdi:palette")}
      </div>
    `}};Yt.properties={...z.properties,_config:{state:!0},_addKey:{state:!0}};customElements.get("arco-climate-modes-editor")||customElements.define("arco-climate-modes-editor",Yt);var vt=class extends ${constructor(){super(...arguments);this._watched=[];this._closeMenu=()=>{window.removeEventListener("pointerdown",this._outside,!0),window.removeEventListener("keydown",this._onKey,!0),window.removeEventListener("scroll",this._onScroll,!0),window.removeEventListener("resize",this._closeMenu),this._anchor=void 0,this._menuMode!==void 0&&(this._menuMode=void 0)};this._outside=t=>{let e=t.composedPath(),o=this.renderRoot.querySelector(".menu");o&&e.includes(o)||this._anchor&&e.includes(this._anchor)||this._closeMenu()};this._onKey=t=>{t.key==="Escape"&&this._closeMenu()};this._onScroll=t=>{let e=this.renderRoot.querySelector(".menu");e&&t.composedPath().includes(e)||this._closeMenu()}}static getConfigElement(){return document.createElement("arco-climate-modes-editor")}static getStubConfig(t){return{type:"custom:arco-climate-modes",entities:Object.keys(t?.states??{}).filter(o=>o.startsWith("climate.")).slice(0,3).map(o=>({entity:o}))}}setConfig(t){this._config=li(t),this._watched=gi(this._config),this._closeMenu()}getCardSize(){return 1}getGridOptions(){return{columns:12,rows:"auto",min_columns:3}}disconnectedCallback(){super.disconnectedCallback(),this._closeMenu()}shouldUpdate(t){if(!this._config)return!1;if(t.has("_config")||t.has("_menuMode"))return!0;let e=t.get("hass");return!e||!this.hass||e.language!==this.hass.language?!0:this._watched.some(o=>e.states[o]!==this.hass.states[o])}updated(){this._menuMode&&this._showMenu()}_setMode(t,e){this.hass?.callService("climate","set_hvac_mode",{entity_id:t,hvac_mode:e})}_onButton(t,e){let o=this._config.buttons[t.mode]?.tap_action;if(o){this._closeMenu(),G(this,this.hass,o,t.items[0]?.device.id);return}if(t.kind==="all"){this._closeMenu();let s=hi(ve(this._config,this.hass));s.length&&this._setMode(s,"off")}else t.kind==="menu"?this._menuMode===t.mode?this._closeMenu():this._openMenu(t.mode,e):t.kind==="direct"&&!t.disabled&&(this._closeMenu(),this._setMode(t.items[0].device.id,t.mode))}_onItem(t,e){let o=e.device.config.tap_action;e.disabled&&!o||(this._closeMenu(),o?G(this,this.hass,o,e.device.id):this._setMode(e.device.id,t.mode))}_press(t,e,o,s){return{click:r=>{ut(r.currentTarget)||t()},down:r=>Pt(r.currentTarget,e?()=>{s?.(),G(this,this.hass,e,o)}:void 0),up:r=>tt(r.currentTarget),menu:r=>{e&&r.preventDefault()}}}_openMenu(t,e){this._anchor=e,this._menuMode=t,window.addEventListener("pointerdown",this._outside,!0),window.addEventListener("keydown",this._onKey,!0),window.addEventListener("scroll",this._onScroll,!0),window.addEventListener("resize",this._closeMenu)}_showMenu(){let t=this.renderRoot.querySelector(".menu");if(!t||!this._anchor)return;try{t.matches(":popover-open")||t.showPopover?.()}catch{}let e=t.getBoundingClientRect(),o=pi(this._anchor.getBoundingClientRect(),{width:e.width,height:e.height},{width:window.innerWidth,height:window.innerHeight});t.style.left=`${o.left}px`,t.style.top=`${o.top}px`}render(){let t=this._config,e=fi(t,this.hass),o=mi(e.length,ui(t),t.button_gap),s=t.colors,r={"--acm-bg":s.background,"--acm-bar":s.bar,"--acm-icon":s.icon,"--acm-icon-active":s.icon_active,"--acm-menu":s.menu,"--acm-menu-text":s.menu_text,"--acm-menu-icon":s.menu_icon,"--acm-menu-sel":s.menu_selected,"--acm-menu-sel-text":s.menu_selected_text,"--acm-w":t.button_width?`${t.button_width}px`:`calc((100cqw - ${o.subtract}px) / ${o.divide})`,"--acm-h":`${t.button_height}px`,"--acm-gap":`${t.button_gap}px`,"--acm-pad":`${t.bar_padding}px`,"--acm-border":s.border,"--acm-border-w":`${t.border?t.border_width:0}px`,"--acm-icon-size":`${t.icon_size}px`,"--acm-menu-fs":`${t.menu_font_size}px`},a=e.find(d=>d.mode===this._menuMode&&d.kind==="menu");return m`
      <ha-card style=${D(r)}>
        <div class="wrap">
          <div class="bar" role="toolbar">${e.map(d=>this._renderButton(d))}</div>
        </div>
        ${a?this._renderMenu(a):h}
      </ha-card>
    `}_renderButton(t){let e=this._config,o=e.buttons[t.mode],s=t.disabled&&!o?.tap_action,r=this._modeName(t.mode),a=this._press(()=>{},o?.hold_action,t.items[0]?.device.id);return m`<button
      class="btn ${t.active?"active":""} ${s?"dim":""}"
      type="button"
      style=${t.active?`background:${e.colors[t.mode]}`:""}
      aria-label=${r}
      title=${r}
      aria-pressed=${t.active?"true":"false"}
      aria-disabled=${s?"true":"false"}
      aria-haspopup=${t.kind==="menu"?"menu":"false"}
      aria-expanded=${t.kind==="menu"?String(this._menuMode===t.mode):h}
      @click=${d=>{ut(d.currentTarget)||this._onButton(t,d.currentTarget)}}
      @pointerdown=${a.down}
      @pointerup=${a.up}
      @pointercancel=${a.up}
      @pointerleave=${a.up}
      @contextmenu=${a.menu}
    >
      <ha-icon .icon=${t.icon}></ha-icon>
    </button>`}_renderMenu(t){return m`<div class="menu" popover="manual" role="menu" aria-label=${this._modeName(t.mode)}>
      ${t.items.map(e=>{let o=e.device,s=this._press(()=>this._onItem(t,e),o.config.hold_action,o.id,()=>this._closeMenu()),r=e.disabled&&!o.config.tap_action;return m`<button
          class="item ${e.selected?"selected":""} ${r?"dim":""}"
          type="button"
          role="menuitem"
          aria-disabled=${r?"true":"false"}
          @click=${s.click}
          @pointerdown=${s.down}
          @pointerup=${s.up}
          @pointercancel=${s.up}
          @pointerleave=${s.up}
          @contextmenu=${s.menu}
        >
          ${o.config.icon?m`<ha-icon .icon=${o.config.icon}></ha-icon>`:h}
          <span class="name">${o.name}</span>
        </button>`})}
    </div>`}_modeName(t){return T(this.hass,t)}};vt.properties={hass:{attribute:!1},_config:{state:!0},_menuMode:{state:!0}},vt.styles=B`
    :host {
      display: block;
    }

    ha-card {
      display: block;
      box-sizing: border-box;
      background: var(--acm-bg);
      box-shadow: none;
      border: none;
      overflow: visible;
      --ha-card-background: transparent;
      --ha-card-box-shadow: none;
      --ha-card-border-width: 0px;
    }

    /* the bar is always centered; the container gives 100cqw = card width to the default button width */
    .wrap {
      container-type: inline-size;
      box-sizing: border-box;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--primary-font-family, Roboto, 'Helvetica Neue', Arial, sans-serif);
      -webkit-tap-highlight-color: transparent;
      user-select: none;
    }
    .bar {
      box-sizing: border-box;
      max-width: 100%;
      display: flex;
      align-items: center;
      gap: var(--acm-gap);
      padding: var(--acm-pad);
      border: var(--acm-border-w) solid var(--acm-border);
      border-radius: 999px;
      background: var(--acm-bar);
    }

    .btn {
      flex: 0 1 auto;
      box-sizing: border-box;
      width: var(--acm-w);
      min-width: 0;
      height: var(--acm-h);
      padding: 0;
      border: 0;
      border-radius: 999px;
      display: grid;
      place-items: center;
      background: transparent;
      color: var(--acm-icon);
      cursor: pointer;
      font: inherit;
      --mdc-icon-size: var(--acm-icon-size);
      transition: background-color 0.2s ease;
    }
    .btn ha-icon {
      display: flex;
      pointer-events: none;
    }
    .btn.active {
      color: var(--acm-icon-active);
    }
    .btn.dim {
      opacity: 0.35;
      cursor: default;
    }

    /* ---------- menu (top layer, never clipped by the dashboard) ---------- */
    .menu {
      position: fixed;
      inset: auto;
      margin: 0;
      box-sizing: border-box;
      min-width: 200px;
      max-width: calc(100vw - 16px);
      max-height: calc(100vh - 16px);
      overflow: auto;
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 2px 4px;
      border: 0;
      border-radius: 16px;
      background: var(--acm-menu);
      color: var(--acm-menu-text);
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
      font-family: var(--primary-font-family, Roboto, 'Helvetica Neue', Arial, sans-serif);
      font-size: var(--acm-menu-fs);
      user-select: none;
    }
    .item {
      box-sizing: border-box;
      width: 100%;
      min-height: 44px;
      padding: 0 16px;
      border: 0;
      border-radius: 14px;
      display: flex;
      align-items: center;
      gap: 12px;
      flex: none;
      background: transparent;
      color: inherit;
      font: inherit;
      font-weight: 500;
      text-align: left;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    .item ha-icon {
      flex: none;
      /* HA's ha-icon has no display rule: left inline, its ha-svg-icon is aligned on the text baseline
         (vertical-align: middle), which pushes the glyph down more and more as the text gets bigger.
         A flex box makes it sit exactly in the middle of the row. */
      display: flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      color: var(--acm-menu-icon);
      --mdc-icon-size: 20px;
    }
    .item .name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .item.selected {
      background: var(--acm-menu-sel);
      color: var(--acm-menu-sel-text);
    }
    .item.selected ha-icon {
      color: inherit;
    }
    .item.dim {
      opacity: 0.4;
      cursor: default;
    }
    .btn:focus-visible,
    .item:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
  `;customElements.get("arco-climate-modes")||customElements.define("arco-climate-modes",vt);var Jt=window;Jt.customCards=Jt.customCards||[];Jt.customCards.some(n=>n.type==="arco-climate-modes")||Jt.customCards.push({type:"arco-climate-modes",name:c(void 0,"card.modes.name"),description:c(void 0,"card.modes.description"),preview:!0});var eo=700,io=5e3,$t=class extends ${constructor(){super(...arguments);this._watched=[]}static getConfigElement(){return document.createElement("arco-climate-editor")}static getStubConfig(t){return{type:"custom:arco-climate",entities:Object.keys(t?.states??{}).filter(o=>o.startsWith("climate.")).slice(0,2).map(o=>({entity:o}))}}setConfig(t){this._config=Ze(t);let e=new Set;this._config.temperature_entity&&e.add(this._config.temperature_entity);for(let o of this._config.entities){e.add(o.entity);for(let s of Object.values(o.modes??{}))for(let r of s??[])r.type==="custom"&&r.entity&&e.add(r.entity)}this._watched=[...e]}getCardSize(){return 6}getGridOptions(){return{columns:6,rows:"auto",min_columns:2}}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._commitTimer),window.clearTimeout(this._clearTimer)}shouldUpdate(t){if(!this._config)return!1;if(t.has("_config")||t.has("_pending"))return!0;let e=t.get("hass");return!e||!this.hass||e.language!==this.hass.language?!0:this._watched.some(o=>e.states[o]!==this.hass.states[o])}willUpdate(t){t.has("hass")&&this._pending?.sent&&this._reconcilePending()}_reconcilePending(){let t=this._pending,e=t&&this.hass?.states[t.entityId];if(!t||!e)return;Object.entries(t.values).every(([s,r])=>Math.abs(_(e.attributes?.[s])-r)<1e-6)&&(window.clearTimeout(this._clearTimer),this._pending=void 0)}_effectiveState(t){let e=t.stateObj,o=this._pending;return!e||!o||o.entityId!==e.entity_id?e:{...e,attributes:{...e.attributes,...o.values}}}_step(t,e){let o=this._config,s=this.hass,r=this._effectiveState(t);if(!o||!s||!r)return;let a=ge(r,t.mode,o.target_modes);if(a.kind==="none")return;let d=w(e.step)&&e.step>0?e.step:ii(r,s),u=e.type==="setpoint_up"?1:-1,l=_(r.attributes.min_temp),p=_(r.attributes.max_temp),f=y=>ot(y,Number.isFinite(l)?l:-1/0,Number.isFinite(p)?p:1/0),g=y=>f(Ye(y+u*d,d)),b={};if(a.kind==="single")b.temperature=g(a.value);else{let y=e.target??"both",k=y==="high"?a.low:g(a.low),Z=y==="low"?a.high:g(a.high);k>Z&&(y==="low"?k=Z:Z=k),b.target_temp_low=k,b.target_temp_high=Z}this._pending={entityId:t.entityConfig.entity,values:b,sent:!1},window.clearTimeout(this._commitTimer),window.clearTimeout(this._clearTimer),this._commitTimer=window.setTimeout(()=>this._commit(),eo)}_commit(){let t=this._pending;!t||!this.hass||(this._pending={...t,sent:!0},this._clearTimer=window.setTimeout(()=>this._pending=void 0,io),Promise.resolve(this.hass.callService("climate","set_temperature",{entity_id:t.entityId,...t.values})).catch(()=>{window.clearTimeout(this._clearTimer),this._pending=void 0}))}render(){let t=this._config;if(!t.entities.length)return m`<ha-card><div class="empty">${c(this.hass,"card.empty")}</div></ha-card>`;let e=Qe(t,this.hass),o=this._effectiveState(e),s=ti(t,this.hass,e),r=ge(o,e.mode,t.target_modes),a=r.kind==="single"?[r.value]:r.kind==="range"?[r.low,r.high]:[],d=Je(t,e.entityConfig,e.mode),u=e.mode!=="off"&&!t.target_modes.includes(e.mode),l=je({min:d.min,max:d.max,sweep:t.arc_angle,current:s,targets:a,full:u}),p=t.colors[e.mode]??t.colors.off,f=s===void 0?void 0:oi(s,t.decimals),g=ni(e.entityConfig,e.mode,t.target_modes),y=`${t.temperature_entity?this.hass?.states?.[t.temperature_entity]?.attributes?.friendly_name??t.temperature_entity:o?.attributes?.friendly_name??e.entityConfig.entity}: ${f?`${f.int}${f.dec?"."+f.dec:""}`:c(this.hass,"card.no_value")}`,k={};for(let M of Ht){let xt=t.ui_colors[M];xt&&(k[`--cac-${ht[M]}`]=xt)}t.max_size>0&&(k["--cac-max"]=`${t.max_size}px`);let Z=ei(t,e)?m`<div
          class="glow"
          style=${D({"box-shadow":`0 0 ${S(t.glow.size)} 0 color-mix(in srgb, ${p} ${t.glow.opacity}%, transparent)`})}
        ></div>`:h;return m`
      <ha-card style=${D(k)}>
        <div class="outer">
          <div class="box">
            <div
              class="wrap"
              style=${D({"--cac-fs":String(t.font_size),"--cac-scale":String(1-2*t.padding/100)})}
            >
              ${Z}
              <svg viewBox="0 0 100 100" role="img" aria-label=${y}>
                <circle class="disc" cx="50" cy="50" r="50"></circle>
                <path class="track" d=${l.track}></path>
                ${l.fill?Bt`<path class="fill" d=${l.fill} style=${D({stroke:p})}></path>`:h}
                ${l.targets.map(M=>Bt`<circle class="tdot" cx=${M.x} cy=${M.y} r=${2}></circle>`)}
                ${l.current?Bt`<circle class="dot" cx=${l.current.x} cy=${l.current.y} r=${2}></circle>`:h}
              </svg>

              <div
                class="center"
                role="button"
                tabindex="0"
                aria-label=${c(this.hass,"card.more_info")}
                @click=${()=>this._moreInfo(e)}
                @keydown=${M=>(M.key==="Enter"||M.key===" ")&&this._moreInfo(e)}
              >
                ${f?m`<span class="int">${f.int}${f.dec?m`<span class="dec ${t.decimals_position}">${f.dec}</span>`:h}</span>`:m`<span class="int">${c(this.hass,"card.no_value")}</span>`}
              </div>

              ${g.length?m`<div class="pills" style=${D({gap:S(t.button.gap)})}>
                    ${g.map((M,xt)=>this._renderButton(M,e,r.kind!=="none",{index:xt,count:g.length}))}
                  </div>`:h}
            </div>
          </div>
        </div>
      </ha-card>
    `}_pillStyle(t,e){let o=Ke(this._config.button,t,{...e,step:t.type!=="custom"}),s=o.radius,r={"min-width":S(o.width),height:S(o.height),"font-size":S(o.font_size),"--cac-icon":S(o.icon_size),"border-radius":`${S(s.top_left)} ${S(s.top_right)} ${S(s.bottom_right)} ${S(s.bottom_left)}`};return o.background&&(r["background-color"]=o.background),o.color&&(r.color=o.color),D(r)}_moreInfo(t){I(this,"hass-more-info",{entityId:t.entityConfig.entity})}_renderButton(t,e,o,s){if(t.type==="custom")return this._renderCustom(t,s);let r=t.type==="setpoint_up";return m`<button
      class="pill"
      style=${this._pillStyle(t,s)}
      ?disabled=${!o}
      aria-label=${c(this.hass,r?"card.step_up":"card.step_down")}
      @click=${()=>this._step(e,t)}
    >
      <ha-icon .icon=${t.icon??(r?"mdi:plus":"mdi:minus")}></ha-icon>
    </button>`}_renderCustom(t,e){let o=this.hass,s=t.entity?o.states[t.entity]:void 0,d=[(t.show_state??!!t.entity)&&t.entity?this._valueText(t,s):"",t.text].filter(Boolean).join(" "),u=t.tap_action??(t.entity?{action:"more-info"}:void 0);return m`<button
      class="pill"
      style=${this._pillStyle(t,e)}
      aria-label=${d||t.icon||""}
      @click=${l=>{ut(l.currentTarget)||G(this,o,u,t.entity)}}
      @pointerdown=${l=>Pt(l.currentTarget,t.hold_action?()=>G(this,o,t.hold_action,t.entity):void 0)}
      @pointerup=${l=>tt(l.currentTarget)}
      @pointercancel=${l=>tt(l.currentTarget)}
      @pointerleave=${l=>tt(l.currentTarget)}
      @contextmenu=${l=>t.hold_action&&l.preventDefault()}
    >
      ${t.icon?m`<ha-icon .icon=${t.icon}></ha-icon>`:h}
      ${d?m`<span class="label">${d}</span>`:h}
    </button>`}_valueText(t,e){if(!e)return c(this.hass,"card.no_value");let o=t.attribute?e.attributes?.[t.attribute]:e.state;if(o==null)return c(this.hass,"card.no_value");let s=_(o),r;return Number.isFinite(s)?r=new Intl.NumberFormat(Ut(this.hass),{maximumFractionDigits:1}).format(s):!t.attribute&&this.hass?.formatEntityState?r=this.hass.formatEntityState(e):r=String(o),r+(t.unit??"")}};$t.styles=We,$t.properties={hass:{attribute:!1},_config:{state:!0},_pending:{state:!0}};customElements.get("arco-climate")||customElements.define("arco-climate",$t);var Zt=window;Zt.customCards=Zt.customCards||[];Zt.customCards.some(n=>n.type==="arco-climate")||Zt.customCards.push({type:"arco-climate",name:"Arco Thermostat",description:c(void 0,"card.description"),preview:!0});console.info("%c ARCO-CLIMATE %c v1.4.1 ","color:#fff;background:#3da5ff;font-weight:700;border-radius:3px 0 0 3px","color:#3da5ff;background:#222;font-weight:700;border-radius:0 3px 3px 0");export{$t as ArcoClimate};
