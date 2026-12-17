var ut=globalThis,pt=ut.ShadowRoot&&(ut.ShadyCSS===void 0||ut.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ot=Symbol(),ie=new WeakMap,W=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==Ot)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(pt&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=ie.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&ie.set(t,e))}return e}toString(){return this.cssText}},mt=n=>new W(typeof n=="string"?n:n+"",void 0,Ot),B=(n,...e)=>{let t=n.length===1?n[0]:e.reduce((i,o,r)=>i+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+n[r+1],n[0]);return new W(t,n,Ot)},oe=(n,e)=>{if(pt)n.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),o=ut.litNonce;o!==void 0&&i.setAttribute("nonce",o),i.textContent=t.cssText,n.appendChild(i)}},Lt=pt?n=>n:n=>n instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return mt(t)})(n):n;var{is:Ye,defineProperty:Je,getOwnPropertyDescriptor:Xe,getOwnPropertyNames:Ze,getOwnPropertySymbols:Qe,getPrototypeOf:ti}=Object,ht=globalThis,ne=ht.trustedTypes,ei=ne?ne.emptyScript:"",ii=ht.reactiveElementPolyfillSupport,Y=(n,e)=>n,Bt={toAttribute(n,e){switch(e){case Boolean:n=n?ei:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,e){let t=n;switch(e){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},se=(n,e)=>!Ye(n,e),re={attribute:!0,type:String,converter:Bt,reflect:!1,useDefault:!1,hasChanged:se};Symbol.metadata??=Symbol("metadata"),ht.litPropertyMetadata??=new WeakMap;var S=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=re){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),o=this.getPropertyDescriptor(e,i,t);o!==void 0&&Je(this.prototype,e,o)}}static getPropertyDescriptor(e,t,i){let{get:o,set:r}=Xe(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:o,set(s){let a=o?.call(this);r?.call(this,s),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??re}static _$Ei(){if(this.hasOwnProperty(Y("elementProperties")))return;let e=ti(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Y("properties"))){let t=this.properties,i=[...Ze(t),...Qe(t)];for(let o of i)this.createProperty(o,t[o])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,o]of t)this.elementProperties.set(i,o)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let o=this._$Eu(t,i);o!==void 0&&this._$Eh.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let o of i)t.unshift(Lt(o))}else e!==void 0&&t.push(Lt(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return oe(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,i);if(o!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:Bt).toAttribute(t,i.type);this._$Em=e,r==null?this.removeAttribute(o):this.setAttribute(o,r),this._$Em=null}}_$AK(e,t){let i=this.constructor,o=i._$Eh.get(e);if(o!==void 0&&this._$Em!==o){let r=i.getPropertyOptions(o),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Bt;this._$Em=o;let a=s.fromAttribute(t,r.type);this[o]=a??this._$Ej?.get(o)??a,this._$Em=null}}requestUpdate(e,t,i,o=!1,r){if(e!==void 0){let s=this.constructor;if(o===!1&&(r=this[e]),i??=s.getPropertyOptions(e),!((i.hasChanged??se)(r,t)||i.useDefault&&i.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:o,wrapped:r},s){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),r!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),o===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,r]of this._$Ep)this[o]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[o,r]of i){let{wrapped:s}=r,a=this[o];s!==!0||this._$AL.has(o)||a===void 0||this.C(o,void 0,r,a)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};S.elementStyles=[],S.shadowRootOptions={mode:"open"},S[Y("elementProperties")]=new Map,S[Y("finalized")]=new Map,ii?.({ReactiveElement:S}),(ht.reactiveElementVersions??=[]).push("2.1.2");var Ht=globalThis,ae=n=>n,ft=Ht.trustedTypes,le=ft?ft.createPolicy("lit-html",{createHTML:n=>n}):void 0,Dt="$lit$",k=`lit$${Math.random().toFixed(9).slice(2)}$`,Ut="?"+k,oi=`<${Ut}>`,D=document,X=()=>D.createComment(""),Z=n=>n===null||typeof n!="object"&&typeof n!="function",Ft=Array.isArray,he=n=>Ft(n)||typeof n?.[Symbol.iterator]=="function",Nt=`[ 	
\f\r]`,J=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ce=/-->/g,de=/>/g,N=RegExp(`>|${Nt}(?:([^\\s"'>=/]+)(${Nt}*=${Nt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ue=/'/g,pe=/"/g,fe=/^(?:script|style|textarea|title)$/i,It=n=>(e,...t)=>({_$litType$:n,strings:e,values:t}),m=It(1),$t=It(2),Ai=It(3),R=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),me=new WeakMap,H=D.createTreeWalker(D,129);function ge(n,e){if(!Ft(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return le!==void 0?le.createHTML(e):e}var _e=(n,e)=>{let t=n.length-1,i=[],o,r=e===2?"<svg>":e===3?"<math>":"",s=J;for(let a=0;a<t;a++){let l=n[a],c,p,u=-1,f=0;for(;f<l.length&&(s.lastIndex=f,p=s.exec(l),p!==null);)f=s.lastIndex,s===J?p[1]==="!--"?s=ce:p[1]!==void 0?s=de:p[2]!==void 0?(fe.test(p[2])&&(o=RegExp("</"+p[2],"g")),s=N):p[3]!==void 0&&(s=N):s===N?p[0]===">"?(s=o??J,u=-1):p[1]===void 0?u=-2:(u=s.lastIndex-p[2].length,c=p[1],s=p[3]===void 0?N:p[3]==='"'?pe:ue):s===pe||s===ue?s=N:s===ce||s===de?s=J:(s=N,o=void 0);let g=s===N&&n[a+1].startsWith("/>")?" ":"";r+=s===J?l+oi:u>=0?(i.push(c),l.slice(0,u)+Dt+l.slice(u)+k+g):l+k+(u===-2?a:g)}return[ge(n,r+(n[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},Q=class n{constructor({strings:e,_$litType$:t},i){let o;this.parts=[];let r=0,s=0,a=e.length-1,l=this.parts,[c,p]=_e(e,t);if(this.el=n.createElement(c,i),H.currentNode=this.el.content,t===2||t===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(o=H.nextNode())!==null&&l.length<a;){if(o.nodeType===1){if(o.hasAttributes())for(let u of o.getAttributeNames())if(u.endsWith(Dt)){let f=p[s++],g=o.getAttribute(u).split(k),_=/([.?@])?(.*)/.exec(f);l.push({type:1,index:r,name:_[2],strings:g,ctor:_[1]==="."?_t:_[1]==="?"?bt:_[1]==="@"?yt:F}),o.removeAttribute(u)}else u.startsWith(k)&&(l.push({type:6,index:r}),o.removeAttribute(u));if(fe.test(o.tagName)){let u=o.textContent.split(k),f=u.length-1;if(f>0){o.textContent=ft?ft.emptyScript:"";for(let g=0;g<f;g++)o.append(u[g],X()),H.nextNode(),l.push({type:2,index:++r});o.append(u[f],X())}}}else if(o.nodeType===8)if(o.data===Ut)l.push({type:2,index:r});else{let u=-1;for(;(u=o.data.indexOf(k,u+1))!==-1;)l.push({type:7,index:r}),u+=k.length-1}r++}}static createElement(e,t){let i=D.createElement("template");return i.innerHTML=e,i}};function U(n,e,t=n,i){if(e===R)return e;let o=i!==void 0?t._$Co?.[i]:t._$Cl,r=Z(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),r===void 0?o=void 0:(o=new r(n),o._$AT(n,t,i)),i!==void 0?(t._$Co??=[])[i]=o:t._$Cl=o),o!==void 0&&(e=U(n,o._$AS(n,e.values),o,i)),e}var gt=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,o=(e?.creationScope??D).importNode(t,!0);H.currentNode=o;let r=H.nextNode(),s=0,a=0,l=i[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new j(r,r.nextSibling,this,e):l.type===1?c=new l.ctor(r,l.name,l.strings,this,e):l.type===6&&(c=new vt(r,this,e)),this._$AV.push(c),l=i[++a]}s!==l?.index&&(r=H.nextNode(),s++)}return H.currentNode=D,o}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},j=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,o){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=U(this,e,t),Z(e)?e===h||e==null||e===""?(this._$AH!==h&&this._$AR(),this._$AH=h):e!==this._$AH&&e!==R&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):he(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==h&&Z(this._$AH)?this._$AA.nextSibling.data=e:this.T(D.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,o=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=Q.createElement(ge(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===o)this._$AH.p(t);else{let r=new gt(o,this),s=r.u(this.options);r.p(t),this.T(s),this._$AH=r}}_$AC(e){let t=me.get(e.strings);return t===void 0&&me.set(e.strings,t=new Q(e)),t}k(e){Ft(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,o=0;for(let r of e)o===t.length?t.push(i=new n(this.O(X()),this.O(X()),this,this.options)):i=t[o],i._$AI(r),o++;o<t.length&&(this._$AR(i&&i._$AB.nextSibling,o),t.length=o)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=ae(e).nextSibling;ae(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},F=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,o,r){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=h}_$AI(e,t=this,i,o){let r=this.strings,s=!1;if(r===void 0)e=U(this,e,t,0),s=!Z(e)||e!==this._$AH&&e!==R,s&&(this._$AH=e);else{let a=e,l,c;for(e=r[0],l=0;l<r.length-1;l++)c=U(this,a[i+l],t,l),c===R&&(c=this._$AH[l]),s||=!Z(c)||c!==this._$AH[l],c===h?e=h:e!==h&&(e+=(c??"")+r[l+1]),this._$AH[l]=c}s&&!o&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},_t=class extends F{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}},bt=class extends F{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}},yt=class extends F{constructor(e,t,i,o,r){super(e,t,i,o,r),this.type=5}_$AI(e,t=this){if((e=U(this,e,t,0)??h)===R)return;let i=this._$AH,o=e===h&&i!==h||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,r=e!==h&&(i===h||o);o&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},vt=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){U(this,e)}},be={M:Dt,P:k,A:Ut,C:1,L:_e,R:gt,D:he,V:U,I:j,H:F,N:bt,U:yt,B:_t,F:vt},ni=Ht.litHtmlPolyfillSupport;ni?.(Q,j),(Ht.litHtmlVersions??=[]).push("3.3.3");var ye=(n,e,t)=>{let i=t?.renderBefore??e,o=i._$litPart$;if(o===void 0){let r=t?.renderBefore??null;i._$litPart$=o=new j(e.insertBefore(X(),r),r,void 0,t??{})}return o._$AI(n),o};var Vt=globalThis,w=class extends S{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ye(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return R}};w._$litElement$=!0,w.finalized=!0,Vt.litElementHydrateSupport?.({LitElement:w});var ri=Vt.litElementPolyfillSupport;ri?.({LitElement:w});(Vt.litElementVersions??=[]).push("4.2.2");var ve={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},xt=n=>(...e)=>({_$litDirective$:n,values:e}),q=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var $e="important",si=" !"+$e,I=xt(class extends q{constructor(n){if(super(n),n.type!==ve.ATTRIBUTE||n.name!=="style"||n.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(n){return Object.keys(n).reduce((e,t)=>{let i=n[t];return i==null?e:e+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`},"")}update(n,[e]){let{style:t}=n.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let i of this.ft)e[i]==null&&(this.ft.delete(i),i.includes("-")?t.removeProperty(i):t[i]=null);for(let i in e){let o=e[i];if(o!=null){this.ft.add(i);let r=typeof o=="string"&&o.endsWith(si);i.includes("-")||r?t.setProperty(i,r?o.slice(0,-11):o,r?$e:""):t[i]=o}}return R}});function G(n,e,t,i){let o=new CustomEvent(e,{detail:t,bubbles:i?.bubbles??!0,composed:i?.composed??!0});return n.dispatchEvent(o),o}function jt(n,e,t,i){if(!t||t.action==="none")return;let o=t.entity??i;switch(t.action){case"more-info":o&&G(n,"hass-more-info",{entityId:o});break;case"toggle":o&&e.callService("homeassistant","toggle",{entity_id:o});break;case"navigate":t.navigation_path&&(history.pushState(null,"",t.navigation_path),G(window,"location-changed",{replace:!1}));break;case"url":t.url_path&&window.open(t.url_path,"_blank","noopener");break;case"perform-action":case"call-service":{let r=t.perform_action??t.service;if(!r||!r.includes("."))break;let[s,a]=r.split(".",2);e.callService(s,a,t.data??t.service_data??{},t.target);break}}}var ai=500,qt=new WeakMap;function xe(n,e){let t={held:!1,timer:void 0};qt.set(n,t),e&&(t.timer=window.setTimeout(()=>{t.held=!0,e()},ai))}function wt(n){let e=qt.get(n);e?.timer&&window.clearTimeout(e.timer)}function we(n){let e=qt.get(n);return e?.held?(e.held=!1,!0):!1}var Ce=n=>Math.round(n*1e3)/1e3;function Ct(n,e=39.55){let t=n*Math.PI/180;return{x:Ce(50+e*Math.sin(t)),y:Ce(50-e*Math.cos(t))}}function Ee(n,e,t=39.55){let i=Ct(n,t),o=Ct(e,t),r=Math.abs(e-n)>180?1:0,s=e>=n?1:0;return`M ${i.x} ${i.y} A ${t} ${t} 0 ${r} ${s} ${o.x} ${o.y}`}function Ae(n,e,t,i){let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return-i/2+o*i}var li=.5;function Se({min:n,max:e,sweep:t,current:i,targets:o=[]}){let r=-t/2,s=t/2,a={track:Ee(r,s),targets:[]},l=i===void 0?void 0:Ae(i,n,e,t);l!==void 0&&(a.current=Ct(l));let c=o.map(f=>Ae(f,n,e,t));a.targets=c.map(f=>Ct(f));let p,u;return c.length===1&&l!==void 0?(p=l,u=c[0]):c.length===2&&(p=Math.min(c[0],c[1]),u=Math.max(c[0],c[1])),p!==void 0&&u!==void 0&&Math.abs(u-p)>=li&&(a.fill=Ee(Math.min(p,u),Math.max(p,u))),a}var Et=["background","disc","track","dot","target_dot","text","button","button_text"],it={background:"#00000000",disc:"#0a0a0d",track:"#252529",dot:"#ffffff",target_dot:"#ffffff",text:"#ffffff",button:"#34343a",button_text:"#ffffff"},ot={background:"bg",disc:"disc",track:"track",dot:"dot",target_dot:"target-dot",text:"text",button:"pill",button_text:"pill-text"},tt=["top_left","top_right","bottom_right","bottom_left"],ci={width:64,height:48,font_size:18,icon_size:29,gap:6,radius:{top_left:100,top_right:100,bottom_right:100,bottom_left:100}},L={enabled:!0,size:56,opacity:72},di=300;function E(n){return`${Math.round(n/di*100*1e4)/1e4}cqw`}function M(n){return typeof n=="number"?n:typeof n=="string"&&n.trim()!==""?Number(n):NaN}function T(n,e,t){return Math.min(t,Math.max(e,n))}var z=(n,e)=>{let t=M(n);return Number.isFinite(t)&&t>0?t:e},ke=(n,e)=>{let t=M(n);return Number.isFinite(t)&&t>=0?t:e};function A(n){if(Array.isArray(n)){if(n.length<3)return;let[o,r,s]=n.slice(0,3).map(M);if(![o,r,s].every(Number.isFinite))return;let a=n.length>=4&&Number.isFinite(M(n[3]))?T(M(n[3]),0,1):1;return{r:T(Math.round(o),0,255),g:T(Math.round(r),0,255),b:T(Math.round(s),0,255),a}}if(typeof n!="string")return;let e=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(n.trim());if(!e)return;let t=e[1];t.length<=4&&(t=t.replace(/./g,o=>o+o));let i=parseInt(t.slice(0,6),16);return{r:i>>16&255,g:i>>8&255,b:i&255,a:t.length===8?parseInt(t.slice(6),16)/255:1}}function C({r:n,g:e,b:t,a:i}){let o=s=>T(Math.round(s),0,255).toString(16).padStart(2,"0"),r=Math.round(T(i,0,1)*255);return`#${o(n)}${o(e)}${o(t)}${r>=255?"":o(r)}`}function Gt(n){let e=A(n);return e?C(e):void 0}function Kt(n,e){let t=A(n),i=A(e);return!t||!i?n===e:C(t)===C(i)}function P(n,e){let t=A(n);return t?C(t):typeof n=="string"&&n.trim()!==""?n.trim():e}function Re(n){if(typeof n=="number"||typeof n=="string"&&n.trim()!==""){let t=M(n);return Number.isFinite(t)?Object.fromEntries(tt.map(i=>[i,T(t,0,100)])):{}}let e={};if(n&&typeof n=="object")for(let t of tt){let i=M(n[t]);Number.isFinite(i)&&(e[t]=T(i,0,100))}return e}function Wt(n,e){return{...e,...Re(n)}}function At(n){let e=ci;return{width:z(n.button_width,e.width),height:z(n.button_height,e.height),font_size:z(n.button_font_size,e.font_size),icon_size:z(n.button_icon_size,e.icon_size),gap:ke(n.button_gap,e.gap),radius:Wt(n.button_radius,e.radius)}}function Te(n,e){let t=z(e?.width,n.width),i=z(e?.height,n.height),o=Wt(e?.radius,n.radius),r=Math.min(t,i)/2,s=Object.fromEntries(tt.map(a=>[a,o[a]/100*r]));return{width:t,height:i,font_size:z(e?.font_size,n.font_size),icon_size:z(e?.icon_size,n.icon_size),radius:s,background:e?.background!==void 0&&P(e.background,"")||void 0,color:e?.color!==void 0&&P(e.color,"")||void 0}}var et=["width","height","font_size","icon_size"];function nt(n,e,t,i){let o=n??{},r={};for(let a of et)r[a]=z(o[e+a],t[a]);i&&(r.gap=ke(o[`${e}gap`],t.gap));let s=Wt(o[`${e}radius`],t.radius);for(let a of tt)r[`radius_${a}`]=s[a];return r}function Yt(n,e,t,i,o){let r={...n},s=o?[...et,"gap"]:[...et];for(let l of s){if(t[l]===i[l])continue;let c=M(t[l]);Number.isFinite(c)&&(l==="gap"?c>=0:c>0)?r[e+l]=c:delete r[e+l]}let a={...Re(r[`${e}radius`])};for(let l of tt){let c=`radius_${l}`;if(t[c]===i[c])continue;let p=M(t[c]);Number.isFinite(p)?a[l]=T(p,0,100):delete a[l]}return Object.keys(a).length?r[`${e}radius`]=a:delete r[`${e}radius`],r}function Jt(n,e,t,i=!1){let o={...n};for(let r of[...et,"radius",...t?["gap"]:[]])delete o[e+r];return i&&(delete o.background,delete o.color),o}function St(n,e,t){if(!n)return!1;let i=[...et,"gap","radius"].map(o=>e+o);return t&&i.push("background","color"),i.some(o=>n[o]!==void 0)}var O=n=>mt(`var(--cac-${ot[n]}, var(--arco-climate-card-${ot[n]}, ${it[n]}))`),ze=B`
  :host {
    display: block;
    height: 100%;
  }

  ha-card {
    display: block;
    height: 100%;
    box-sizing: border-box;
    background: ${O("background")};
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
    color: ${O("text")};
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
    fill: ${O("disc")};
  }
  .track,
  .fill {
    fill: none;
    stroke-width: 6.25;
    stroke-linecap: round;
  }
  .track {
    stroke: ${O("track")};
  }
  .dot {
    fill: ${O("dot")};
  }
  .tdot {
    fill: ${O("target_dot")};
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
    color: ${O("text")};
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
    background-color: ${O("button")};
    color: ${O("button_text")};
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
`;var kt={"card.name":"Arco Climate","card.description":"One thermostat gauge for all your climate entities, with per-mode customizable pills.","card.empty":"Add at least one climate entity in the card editor.","card.no_value":"--","card.more_info":"Show details","card.step_down":"Decrease","card.step_up":"Increase","editor.entities":"Climate entities (priority order)","editor.entities_help":"When several devices are on at the same time, the first one in the list wins.","editor.add_entity":"Add a climate entity","editor.priority":"Priority","editor.move_up":"Move up","editor.move_down":"Move down","editor.remove":"Remove","editor.expand":"Expand / collapse","editor.buttons_default":"default (\u2212 / +)","editor.buttons_none":"no pills","editor.buttons_count":"{n} pill(s)","editor.add_button":"Add pill","editor.customize":"Customize","editor.reset_default":"Reset to default","editor.pill":"Pill {n}","editor.no_entities":"No entities yet. Add one below.","editor.modes_title":"Pills for each mode","editor.section.scale":"Scale","editor.scale_mode":"Arc limits","editor.scale_mode.global":"One min / max for the whole card","editor.scale_mode.per_mode":"Different min / max for each mode of each device","editor.mode_scale":"Arc limits for this mode","editor.mode_scale_help":'Empty = the card-level min / max set in "Scale".',"editor.scale_use_global":"Use the card-level limits","editor.section.number":"Temperature text","editor.section.behavior":"Behavior","editor.section.colors":"Colors","editor.sensor":"Temperature sensor (big number and white dot)","editor.sensor_help":"Fixed source of the current temperature: it does not change with the active climate entity. Leave empty to use the active entity.","editor.temperature_entity":"Temperature entity","editor.temperature_attribute":"Attribute (empty = state)","editor.section.size":"Size and space","editor.section.glow":"Glow","editor.section.buttons":"Buttons style (all pills)","editor.max_size":"Maximum size (px, 0 = fill the available space)","editor.padding":"Space around the circle (% of the card)","editor.glow":"Show the colored glow behind the circle","editor.glow_size":"Glow size (blur, scales with the card)","editor.glow_opacity":"Glow transparency (opacity)","editor.customized":"customized","editor.restore_default":"Restore default","editor.restore_all_colors":"Restore all default colors","editor.opacity":"Opacity","editor.inherit":"Use the general style","editor.inherit_all":"Use the general style for everything","editor.pill_style":"Pill style (size, corners, colors)","editor.pill_style_help":"Only what you change here overrides the general buttons style.","editor.style_help":"Sizes are in px for a 300 px wide card and scale with the card. Corners: 100 % = fully round, 0 = square.","editor.colors_help":"Pick the color and its transparency, or type #RRGGBB / #RRGGBBAA.","editor.colors_components":"Card parts","editor.colors_modes":"Mode colors (arc band and glow)","editor.color.background":"Card background","editor.color.disc":"Circle","editor.color.track":"Arc (empty part)","editor.color.dot":"Current temperature dot","editor.color.target_dot":"Setpoint dot","editor.color.text":"Temperature text","editor.color.button":"Button background","editor.color.button_text":"Button text and icon","editor.style.width":"Width (px, grows if the content needs it)","editor.style.height":"Height (px)","editor.style.font_size":"Font size (px)","editor.style.icon_size":"Icon size (px)","editor.style.gap":"Gap between buttons (px)","editor.style.radius_top_left":"Top-left corner (%)","editor.style.radius_top_right":"Top-right corner (%)","editor.style.radius_bottom_left":"Bottom-left corner (%)","editor.style.radius_bottom_right":"Bottom-right corner (%)","editor.min":"Scale minimum (\xB0)","editor.max":"Scale maximum (\xB0)","editor.arc_angle":"Arc opening (\xB0 of sweep)","editor.font_size":"Font size (scales with the card)","editor.decimals":"Decimal digits","editor.decimals_position":"Decimals position","editor.active_when":'A device counts as "on" when',"editor.active_when.mode":'its mode is not "off"',"editor.active_when.action":"it is actually heating / cooling (hvac_action)","editor.target_modes":"Modes with a setpoint (second dot)","editor.top":"Top (superscript)","editor.bottom":"Bottom","editor.type":"Type","editor.type.setpoint_down":"Setpoint \u2212","editor.type.setpoint_up":"Setpoint +","editor.type.custom":"Custom (icon / sensor / action)","editor.icon":"Icon","editor.text":"Text","editor.entity":"Entity","editor.attribute":"Attribute (empty = state)","editor.unit":"Unit","editor.show_state":"Show the value","editor.tap_action":"Tap action","editor.hold_action":"Hold action","editor.step":"Step (\xB0)","editor.target":"Setpoint to change","editor.target.both":"Both (default)","editor.target.low":"Low","editor.target.high":"High","mode.off":"Off","mode.heat":"Heat","mode.cool":"Cool","mode.heat_cool":"Heat / Cool","mode.auto":"Auto","mode.dry":"Dry","mode.fan_only":"Fan only"},Me={"card.name":"Arco Climate","card.description":"Un unico termostato ad arco per tutti i tuoi dispositivi climate, con pillole personalizzabili per ogni modalit\xE0.","card.empty":"Aggiungi almeno un'entit\xE0 climate dall'editor della card.","card.no_value":"--","card.more_info":"Mostra dettagli","card.step_down":"Diminuisci","card.step_up":"Aumenta","editor.entities":"Dispositivi climate (in ordine di priorit\xE0)","editor.entities_help":"Se pi\xF9 dispositivi sono accesi insieme, vince il primo della lista.","editor.add_entity":"Aggiungi un dispositivo climate","editor.priority":"Priorit\xE0","editor.move_up":"Sposta su","editor.move_down":"Sposta gi\xF9","editor.remove":"Rimuovi","editor.expand":"Espandi / comprimi","editor.buttons_default":"predefiniti (\u2212 / +)","editor.buttons_none":"nessuna pillola","editor.buttons_count":"{n} pillola/e","editor.add_button":"Aggiungi pillola","editor.customize":"Personalizza","editor.reset_default":"Ripristina predefiniti","editor.pill":"Pillola {n}","editor.no_entities":"Nessun dispositivo. Aggiungine uno qui sotto.","editor.modes_title":"Pillole per ogni modalit\xE0","editor.section.scale":"Scala","editor.scale_mode":"Limiti dell'arco","editor.scale_mode.global":"Un solo minimo / massimo per tutta la card","editor.scale_mode.per_mode":"Minimo / massimo diversi per ogni modalit\xE0 di ogni dispositivo","editor.mode_scale":"Limiti dell'arco per questa modalit\xE0","editor.mode_scale_help":'Vuoto = minimo / massimo della card impostati in "Scala".',"editor.scale_use_global":"Usa i limiti della card","editor.section.number":"Testo della temperatura","editor.section.behavior":"Comportamento","editor.section.colors":"Colori","editor.sensor":"Sensore di temperatura (numero centrale e pallino bianco)","editor.sensor_help":"Sorgente fissa della temperatura attuale: non cambia in base al dispositivo climate attivo. Se lo lasci vuoto usa l'entit\xE0 attiva.","editor.temperature_entity":"Entit\xE0 della temperatura","editor.temperature_attribute":"Attributo (vuoto = stato)","editor.section.size":"Dimensioni e spazio","editor.section.glow":"Glow (alone colorato)","editor.section.buttons":"Stile dei pulsanti (tutte le pillole)","editor.max_size":"Dimensione massima (px, 0 = riempi lo spazio disponibile)","editor.padding":"Spazio attorno al cerchio (% della card)","editor.glow":"Mostra il glow colorato dietro al cerchio","editor.glow_size":"Dimensione del glow (sfocatura, scala con la card)","editor.glow_opacity":"Trasparenza del glow (opacit\xE0)","editor.customized":"personalizzato","editor.restore_default":"Ripristina predefinito","editor.restore_all_colors":"Ripristina tutti i colori predefiniti","editor.opacity":"Opacit\xE0","editor.inherit":"Usa lo stile generale","editor.inherit_all":"Usa lo stile generale per tutto","editor.pill_style":"Stile della pillola (dimensioni, angoli, colori)","editor.pill_style_help":"Solo ci\xF2 che modifichi qui sostituisce lo stile generale dei pulsanti.","editor.style_help":"Le misure sono in px per una card larga 300 px e scalano con la card. Angoli: 100 % = completamente rotondo, 0 = squadrato.","editor.colors_help":"Scegli colore e trasparenza, oppure scrivi #RRGGBB / #RRGGBBAA.","editor.colors_components":"Parti della card","editor.colors_modes":"Colori delle modalit\xE0 (fascia dell\u2019arco e glow)","editor.color.background":"Sfondo della card","editor.color.disc":"Cerchio","editor.color.track":"Arco (parte vuota)","editor.color.dot":"Pallino temperatura attuale","editor.color.target_dot":"Pallino temperatura impostata","editor.color.text":"Testo della temperatura","editor.color.button":"Sfondo dei pulsanti","editor.color.button_text":"Testo e icone dei pulsanti","editor.style.width":"Larghezza (px, si allarga se serve)","editor.style.height":"Altezza (px)","editor.style.font_size":"Dimensione font (px)","editor.style.icon_size":"Dimensione icona (px)","editor.style.gap":"Spazio tra i pulsanti (px)","editor.style.radius_top_left":"Angolo alto sinistra (%)","editor.style.radius_top_right":"Angolo alto destra (%)","editor.style.radius_bottom_left":"Angolo basso sinistra (%)","editor.style.radius_bottom_right":"Angolo basso destra (%)","editor.min":"Minimo della scala (\xB0)","editor.max":"Massimo della scala (\xB0)","editor.arc_angle":"Ampiezza dell\u2019arco (gradi)","editor.font_size":"Dimensione font (scala con la card)","editor.decimals":"Cifre decimali","editor.decimals_position":"Posizione dei decimali","editor.active_when":'Un dispositivo conta come "acceso" quando',"editor.active_when.mode":'la sua modalit\xE0 non \xE8 "off"',"editor.active_when.action":"sta davvero scaldando / raffreddando (hvac_action)","editor.target_modes":"Modalit\xE0 con temperatura impostabile (secondo pallino)","editor.top":"In alto (apice)","editor.bottom":"In basso","editor.type":"Tipo","editor.type.setpoint_down":"Temperatura impostata \u2212","editor.type.setpoint_up":"Temperatura impostata +","editor.type.custom":"Personalizzata (icona / sensore / azione)","editor.icon":"Icona","editor.text":"Testo","editor.entity":"Entit\xE0","editor.attribute":"Attributo (vuoto = stato)","editor.unit":"Unit\xE0","editor.show_state":"Mostra il valore","editor.tap_action":"Azione al tocco","editor.hold_action":"Azione tocco prolungato","editor.step":"Passo (\xB0)","editor.target":"Temperatura da modificare","editor.target.both":"Entrambe (predefinito)","editor.target.low":"Minima","editor.target.high":"Massima","mode.off":"Spento","mode.heat":"Caldo","mode.cool":"Freddo","mode.heat_cool":"Caldo / Freddo","mode.auto":"Auto","mode.dry":"Deumidifica","mode.fan_only":"Ventilazione"};function Rt(n){return(n?.locale?.language??n?.language??"en").toLowerCase().startsWith("it")?"it":"en"}function d(n,e,t){let o=(Rt(n)==="it"?Me:kt)[e]??kt[e]??e;if(t)for(let[r,s]of Object.entries(t))o=o.replace(`{${r}}`,String(s));return o}function Tt(n,e){let t=n?.localize?.(`component.climate.entity_component._.state.${e}`);if(t)return t;let i=`mode.${e}`;return(Rt(n)==="it"?Me:kt)[i]??kt[i]??e}var rt=["off","heat","cool","heat_cool","auto","dry","fan_only"],st=["heat","cool","auto","heat_cool"];var y={min:10,max:35,arc_angle:240,font_size:87,decimals:1,decimals_position:"top",active_when:"mode"},at={heat:"#e86243",cool:"#3da5ff",heat_cool:"#9c7bff",auto:"#3ccf91",dry:"#f2c94c",fan_only:"#8fa3b8",off:"#6b6f78"};function b(n){return typeof n=="number"?n:typeof n=="string"&&n.trim()!==""?Number(n):NaN}function x(n){return typeof n=="number"&&Number.isFinite(n)}function K(n,e,t){return Math.min(t,Math.max(e,n))}function ui(n){let e=String(n);return e.includes("e-")?Number(e.split("e-")[1]):e.split(".")[1]?.length??0}function Pe(n,e){let t=Math.round(n/e)*e;return Number(t.toFixed(ui(e)))}function Xt(n){if(n==null)return[];if(!Array.isArray(n))throw new Error('"entities" must be a list');let e=[];for(let t of n)typeof t=="string"&&t?e.push({entity:t}):t&&typeof t=="object"&&typeof t.entity=="string"&&t.entity&&e.push({...t});return e}function Oe(n,e,t){if(n.scale_mode!=="per_mode")return{min:n.min,max:n.max};let i=e?.scale?.[t],o=b(i?.min),r=b(i?.max),s=x(o)?o:n.min,a=x(r)?r:n.max;return a>s?{min:s,max:a}:{min:n.min,max:n.max}}function Le(n){if(!n||typeof n!="object")throw new Error("Invalid configuration");let e=x(b(n.min))?b(n.min):y.min,t=x(b(n.max))?b(n.max):y.max;if(!(t>e))throw new Error('"max" must be greater than "min"');let i=b(n.arc_angle),o=b(n.font_size),r=b(n.decimals),s={};for(let _ of rt)s[_]=P(n.colors?.[_],at[_]);let a={};for(let _ of Et){let v=P(n.colors?.[_],"");v&&(a[_]=v)}let l=typeof n.temperature_entity=="string"?n.temperature_entity.trim():"",c=typeof n.temperature_attribute=="string"?n.temperature_attribute.trim():"",p=b(n.glow_size),u=b(n.glow_opacity),f=b(n.max_size),g=b(n.padding);return{entities:Xt(n.entities),temperature_entity:l||void 0,temperature_attribute:l&&c?c:void 0,min:e,max:t,scale_mode:n.scale_mode==="per_mode"?"per_mode":"global",arc_angle:x(i)?K(i,90,340):y.arc_angle,font_size:x(o)&&o>0?o:y.font_size,decimals:x(r)?K(Math.round(r),0,2):y.decimals,decimals_position:n.decimals_position==="bottom"?"bottom":y.decimals_position,active_when:n.active_when==="action"?"action":y.active_when,target_modes:Array.isArray(n.target_modes)?n.target_modes.map(String):[...st],glow:{enabled:n.glow===void 0?L.enabled:n.glow!==!1&&String(n.glow)!=="false",size:x(p)&&p>=0?p:L.size,opacity:x(u)?K(u,0,100):L.opacity},max_size:x(f)&&f>0?f:0,padding:x(g)?K(g,0,40):0,button:At(n),colors:s,ui_colors:a}}var zt=["unavailable","unknown"],pi=["idle","off"];function Be(n,e){if(!n||zt.includes(n.state)||n.state==="off")return!1;if(e==="action"){let t=n.attributes?.hvac_action;if(typeof t=="string")return!pi.includes(t)}return!0}function Ne(n,e){if(!n.entities.length)return;let t=n.entities.map((s,a)=>({index:a,entityConfig:s,stateObj:e?.states?.[s.entity]})),i=t.find(s=>Be(s.stateObj,n.active_when));!i&&n.active_when==="action"&&(i=t.find(s=>s.stateObj&&!zt.includes(s.stateObj.state)&&s.stateObj.state!=="off")),i||(i=t.find(s=>s.stateObj&&!zt.includes(s.stateObj.state))),i||(i=t[0]);let o=i.stateObj?.state,r=o&&!zt.includes(o)?o:"off";return{...i,mode:r}}function mi(n){let e=b(n?.attributes?.current_temperature);return Number.isFinite(e)?e:void 0}function hi(n,e){if(!n)return;let t;if(e)t=n.attributes?.[e];else{let o=n.entity_id?.split(".")[0];o==="climate"?t=n.attributes?.current_temperature:o==="weather"?t=n.attributes?.temperature:t=n.state}let i=b(t);return Number.isFinite(i)?i:void 0}function He(n,e,t){return n.temperature_entity?hi(e?.states?.[n.temperature_entity],n.temperature_attribute):mi(t?.stateObj)}function De(n,e){return n.glow.enabled&&n.glow.opacity>0&&!!e&&Be(e.stateObj,n.active_when)}function Zt(n,e,t){if(!n||!t.includes(e))return{kind:"none"};let i=n.attributes??{},o=b(i.temperature),r=b(i.target_temp_low),s=b(i.target_temp_high);return Number.isFinite(r)&&Number.isFinite(s)&&(e==="heat_cool"||!Number.isFinite(o))?{kind:"range",low:r,high:s}:Number.isFinite(o)?{kind:"single",value:o}:{kind:"none"}}function Ue(n,e){let t=b(n?.attributes?.target_temp_step);return Number.isFinite(t)&&t>0?t:e?.config?.unit_system?.temperature==="\xB0F"?1:.5}function Fe(n,e){let[t,i=""]=n.toFixed(e).split(".");return{int:t,dec:i}}function Mt(n,e){return e.includes(n)?[{type:"setpoint_down"},{type:"setpoint_up"}]:[]}function Ie(n,e,t){let i=n.modes?.[e];return Array.isArray(i)?i:Mt(e,t)}function Ve(n){let e=n?.attributes?.hvac_modes;if(!Array.isArray(e)||!e.length)return[...rt];let t=rt.filter(r=>e.includes(r)),i=e.filter(r=>!rt.includes(r));return[...t.includes("off")?t:["off",...t],...i]}var{I:no}=be;var fi={},je=(n,e=fi)=>n._$AH=e;var qe=xt(class extends q{constructor(){super(...arguments),this.key=h}render(n,e){return this.key=n,e}update(n,[e,t]){return e!==this.key&&(je(n),this.key=e),t}});var lt=class extends w{constructor(){super(),this.label="",this.value="#000000",this.overridden=!1,this.resetLabel="Restore default",this.alphaLabel="Opacity"}_emit(e){this.dispatchEvent(new CustomEvent("color-changed",{detail:{value:e}}))}_rgba(){return A(this.value)??{r:0,g:0,b:0,a:1}}_onPicker(e){let t=A(e.target.value);t&&this._emit(C({...t,a:this._rgba().a}))}_onAlpha(e){let t=Number(e.target.value)/100;Number.isFinite(t)&&this._emit(C({...this._rgba(),a:t}))}_onText(e){let t=e.target,i=t.value.trim();/^[0-9a-f]{3,8}$/i.test(i)&&(i=`#${i}`);let o=A(i);if(!o){t.value=this._display(),t.classList.add("bad"),window.setTimeout(()=>t.classList.remove("bad"),600);return}this._emit(C(o))}_display(){let e=A(this.value);return e?C(e):this.value??""}render(){let e=A(this.value),t=this._rgba(),i=C({...t,a:1}),o=Math.round(t.a*100);return m`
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
    `}};lt.properties={label:{type:String},value:{type:String},overridden:{type:Boolean},resetLabel:{type:String},alphaLabel:{type:String}},lt.styles=B`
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
  `;customElements.get("arco-climate-color-field")||customElements.define("arco-climate-color-field",lt);var Qt=["heat","cool","heat_cool","auto","dry","fan_only"],te=["background","disc","track","dot","target_dot","text","button","button_text"],Ke=["min","max","arc_angle","font_size","decimals","max_size","padding","glow_size","glow_opacity"],gi=[...Ke,"decimals_position","active_when","target_modes","glow","scale_mode"],Ge={max_size:0,padding:0,glow:!0,scale_mode:"global"};async function _i(){if(!customElements.get("ha-form"))try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}}var bi=n=>JSON.parse(JSON.stringify(n));function yi(n){let e={};for(let[t,i]of Object.entries(n))i==null||i===""||(e[t]=i);if(e.type==="custom")delete e.step,delete e.target,e.entity?e.show_state===!0&&delete e.show_state:(delete e.attribute,delete e.unit,delete e.show_state);else{for(let t of["text","entity","attribute","unit","show_state","tap_action","hold_action"])delete e[t];e.target==="both"&&delete e.target}return e}var ct=class extends w{constructor(){super();this._styleLabel=t=>t.title??d(this.hass,`editor.style.${t.name??""}`);this._computeLabel=t=>t.title?t.title:d(this.hass,`editor.${t.name??""}`);this._open=new Set,this._addKey=0}connectedCallback(){super.connectedCallback(),_i()}setConfig(t){this._config={...t,entities:Xt(t.entities)}}get _targetModes(){return this._config?.target_modes??[...st]}_emit(t){this._config=t,G(this,"config-changed",{config:t})}_toggle(t){let i=new Set(this._open);i.delete(t)||i.add(t),this._open=i}_remapOpen(t){let i=new Set;for(let o of this._open){let r=/^e:(\d+)(.*)$/.exec(o);if(!r)i.add(o);else{let s=t(Number(r[1]));s!==void 0&&i.add(`e:${s}${r[2]}`)}}this._open=i}_sensorData(){let t=this._config;return{temperature_entity:t.temperature_entity??"",temperature_attribute:t.temperature_attribute??""}}_sensorSchema(){let t=this._config?.temperature_entity;return[{name:"temperature_entity",selector:{entity:{domain:["sensor","climate","weather","input_number","number"]}}},...t?[{name:"temperature_attribute",selector:{attribute:{entity_id:t}}}]:[]]}_sensorChanged(t){t.stopPropagation();let i=t.detail.value,o=this._config,r={...o},s=typeof i.temperature_entity=="string"?i.temperature_entity:"";if(s!==(o.temperature_entity??""))s?r.temperature_entity=s:delete r.temperature_entity,delete r.temperature_attribute;else{let a=typeof i.temperature_attribute=="string"?i.temperature_attribute:"";a&&s?r.temperature_attribute=a:delete r.temperature_attribute}this._emit(r)}_generalData(){let t=this._config;return{min:t.min??y.min,max:t.max??y.max,scale_mode:t.scale_mode??"global",arc_angle:t.arc_angle??y.arc_angle,font_size:t.font_size??y.font_size,decimals:String(t.decimals??y.decimals),decimals_position:t.decimals_position??y.decimals_position,active_when:t.active_when??y.active_when,target_modes:t.target_modes??st,max_size:t.max_size??0,padding:t.padding??0,glow:t.glow??L.enabled,glow_size:t.glow_size??L.size,glow_opacity:t.glow_opacity??L.opacity}}_generalSchema(){let t=this.hass,i=(o,r)=>({value:o,label:r});return[{type:"expandable",name:"",title:d(t,"editor.section.scale"),schema:[{name:"scale_mode",selector:{select:{mode:"list",options:[i("global",d(t,"editor.scale_mode.global")),i("per_mode",d(t,"editor.scale_mode.per_mode"))]}}},{type:"grid",name:"",schema:[{name:"min",selector:{number:{mode:"box",step:.5}}},{name:"max",selector:{number:{mode:"box",step:.5}}}]},{name:"arc_angle",selector:{number:{min:180,max:320,step:5,mode:"slider"}}}]},{type:"expandable",name:"",title:d(t,"editor.section.number"),schema:[{name:"font_size",selector:{number:{min:30,max:160,step:1,mode:"slider"}}},{type:"grid",name:"",schema:[{name:"decimals",selector:{select:{mode:"dropdown",options:[i("0","0"),i("1","1"),i("2","2")]}}},{name:"decimals_position",selector:{select:{mode:"dropdown",options:[i("top",d(t,"editor.top")),i("bottom",d(t,"editor.bottom"))]}}}]}]},{type:"expandable",name:"",title:d(t,"editor.section.size"),schema:[{name:"max_size",selector:{number:{min:0,max:1200,step:10,mode:"box",unit_of_measurement:"px"}}},{name:"padding",selector:{number:{min:0,max:40,step:1,mode:"slider",unit_of_measurement:"%"}}}]},{type:"expandable",name:"",title:d(t,"editor.section.glow"),schema:[{name:"glow",selector:{boolean:{}}},{name:"glow_size",selector:{number:{min:0,max:150,step:1,mode:"slider"}}},{name:"glow_opacity",selector:{number:{min:0,max:100,step:1,mode:"slider",unit_of_measurement:"%"}}}]},{type:"expandable",name:"",title:d(t,"editor.section.behavior"),schema:[{name:"active_when",selector:{select:{mode:"list",options:[i("mode",d(t,"editor.active_when.mode")),i("action",d(t,"editor.active_when.action"))]}}},{name:"target_modes",selector:{select:{multiple:!0,mode:"list",options:["heat","cool","heat_cool","auto","dry","fan_only"].map(o=>i(o,Tt(t,o)))}}}]}]}_generalChanged(t){t.stopPropagation();let i=t.detail.value,o=this._generalData(),r={...this._config};for(let s of gi){if(JSON.stringify(i[s])===JSON.stringify(o[s]))continue;let a=i[s];if(a==null||a===""||typeof a=="number"&&Number.isNaN(a)){delete r[s];continue}Ke.includes(s)&&(a=Number(a)),s in Ge&&a===Ge[s]?delete r[s]:r[s]=a}this._emit(r)}_styleSchema(t){let i=(o,r,s)=>({name:o,selector:{number:{min:r,max:s,step:1,mode:"box"}}});return[{type:"grid",name:"",schema:[i("width",16,240),i("height",16,160)]},{type:"grid",name:"",schema:[i("font_size",6,80),i("icon_size",6,100)]},...t?[i("gap",0,80)]:[],{type:"grid",name:"",schema:[i("radius_top_left",0,100),i("radius_top_right",0,100),i("radius_bottom_left",0,100),i("radius_bottom_right",0,100)]}]}get _buttonBase(){return At(this._config??{})}_buttonsStyleChanged(t){t.stopPropagation();let i=this._config,o=nt(i,"button_",this._buttonBase,!0);this._emit(Yt(i,"button_",t.detail.value,o,!0))}_colorEntry(t){let o={...at,...it}[t]??"#000000",r=this._config?.colors?.[t];return{value:r===void 0?o:Gt(r)??P(r,o),overridden:r!==void 0&&!Kt(r,o)}}_colorChanged(t,i){let o={...at,...it},r={...this._config?.colors??{}};i===void 0||Kt(i,o[t])?delete r[t]:r[t]=i;let s={...this._config};Object.keys(r).length?s.colors=r:delete s.colors,this._emit(s)}_resetColors(){let t={...this._config};delete t.colors,this._emit(t)}_resetButtonsStyle(){this._emit(Jt(this._config,"button_",!0))}_colorField(t,i){let{value:o,overridden:r}=this._colorEntry(t);return m`<arco-climate-color-field
      .label=${i}
      .value=${o}
      .overridden=${r}
      .resetLabel=${d(this.hass,"editor.restore_default")}
      .alphaLabel=${d(this.hass,"editor.opacity")}
      @color-changed=${s=>this._colorChanged(t,s.detail.value)}
      @color-reset=${()=>this._colorChanged(t,void 0)}
    ></arco-climate-color-field>`}_section(t,i,o,r){let s=this._open.has(t);return m`
      <div class="sec">
        <button class="shead" type="button" aria-expanded=${s} @click=${()=>this._toggle(t)}>
          <span class="grow">${i}</span>
          ${r?m`<span class="badge">${r}</span>`:h}
          <ha-icon .icon=${s?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
        </button>
        ${s?m`<div class="sbody">${o()}</div>`:h}
      </div>
    `}_renderButtonsStyle(){let t=this.hass,i=this._config;return m`
      <div class="help">${d(t,"editor.style_help")}</div>
      <ha-form
        .hass=${t}
        .data=${nt(i,"button_",this._buttonBase,!0)}
        .schema=${this._styleSchema(!0)}
        .computeLabel=${this._styleLabel}
        @value-changed=${this._buttonsStyleChanged}
      ></ha-form>
      ${St(i,"button_",!1)?m`<div class="row">
            <button class="btn ghost" type="button" @click=${()=>this._resetButtonsStyle()}>
              <ha-icon icon="mdi:restore"></ha-icon>${d(t,"editor.restore_default")}
            </button>
          </div>`:h}
    `}_renderColors(){let t=this.hass,i=[...te,...Qt].some(o=>this._colorEntry(o).overridden);return m`
      <div class="help">${d(t,"editor.colors_help")}</div>
      <div class="subtitle">${d(t,"editor.colors_components")}</div>
      ${te.map(o=>this._colorField(o,d(t,`editor.color.${o}`)))}
      <div class="subtitle">${d(t,"editor.colors_modes")}</div>
      ${Qt.map(o=>this._colorField(o,Tt(t,o)))}
      ${i?m`<div class="row">
            <button class="btn ghost" type="button" @click=${()=>this._resetColors()}>
              <ha-icon icon="mdi:restore"></ha-icon>${d(t,"editor.restore_all_colors")}
            </button>
          </div>`:h}
    `}_addEntity(t){t.stopPropagation();let i=t.detail.value?.entity;if(!i)return;let o=this._config;this._emit({...o,entities:[...o.entities,{entity:i}]}),this._open=new Set(this._open).add(`e:${o.entities.length}`),this._addKey++}_entityChanged(t,i){i.stopPropagation();let o=i.detail.value?.entity,r=this._config;if(!o||o===r.entities[t].entity)return;let s=[...r.entities];s[t]={...s[t],entity:o},this._emit({...r,entities:s})}_move(t,i){let o=this._config,r=t+i;if(r<0||r>=o.entities.length)return;let s=[...o.entities];[s[t],s[r]]=[s[r],s[t]],this._remapOpen(a=>a===t?r:a===r?t:a),this._emit({...o,entities:s})}_removeEntity(t){let i=this._config,o=i.entities.filter((r,s)=>s!==t);this._remapOpen(r=>r===t?void 0:r>t?r-1:r),this._emit({...i,entities:o})}_setButtons(t,i,o){let r=this._config,s=r.entities[t],a=(s.modes??{})[i]??Mt(i,this._targetModes),l=o(bi(a)),c={...s.modes??{}};l===void 0?delete c[i]:c[i]=l;let p=[...r.entities],u={...s,modes:c};Object.keys(c).length||delete u.modes,p[t]=u,this._emit({...r,entities:p})}_buttonChanged(t,i,o,r){r.stopPropagation(),this._setButtons(t,i,s=>{let a=s[o],l=this._buttonData(a),c={...r.detail.value};c.show_state===l.show_state&&(c.show_state=a.show_state),c.type!==a.type&&delete c.icon;let p=yi(c);return s.map((u,f)=>f===o?p:u)})}_closePillPanels(t,i){let o=`e:${t}:m:${i}:p:`;this._open=new Set([...this._open].filter(r=>!r.startsWith(o)))}_moveButton(t,i,o,r){this._closePillPanels(t,i),this._setButtons(t,i,s=>{let a=o+r;return a<0||a>=s.length||([s[o],s[a]]=[s[a],s[o]]),s})}_buttonData(t){return t.type==="custom"?{...t,show_state:t.show_state??!!t.entity}:{...t,target:t.target??"both"}}_buttonSchema(t,i){let o=this.hass,r=(a,l)=>({value:a,label:l}),s={name:"type",required:!0,selector:{select:{mode:"dropdown",options:["setpoint_down","setpoint_up","custom"].map(a=>r(a,d(o,`editor.type.${a}`)))}}};return t.type==="custom"?[s,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}}},{name:"text",selector:{text:{}}}]},{name:"entity",selector:{entity:{}}},...t.entity?[{type:"grid",name:"",schema:[{name:"attribute",selector:{attribute:{entity_id:t.entity}}},{name:"unit",selector:{text:{}}}]},{name:"show_state",selector:{boolean:{}}}]:[],{name:"tap_action",selector:{ui_action:{default_action:t.entity?"more-info":"none"}}},{name:"hold_action",selector:{ui_action:{default_action:"none"}}}]:[s,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{placeholder:t.type==="setpoint_up"?"mdi:plus":"mdi:minus"}}},{name:"step",selector:{number:{min:.1,max:5,step:.1,mode:"box"}}}]},...i==="heat_cool"||i==="auto"?[{name:"target",selector:{select:{mode:"dropdown",options:["both","low","high"].map(a=>r(a,d(o,`editor.target.${a}`)))}}}]:[]]}_icon(t,i,o,r=!1){return m`<button
      class="ib"
      type="button"
      title=${d(this.hass,i)}
      aria-label=${d(this.hass,i)}
      ?disabled=${r}
      @click=${o}
    >
      <ha-icon .icon=${t}></ha-icon>
    </button>`}render(){if(!this._config)return m``;let t=this.hass,i=this._config.entities,o=i.map(r=>r.entity);return m`
      <div class="editor">
        <div class="title">${d(t,"editor.entities")}</div>
        <div class="help">${d(t,"editor.entities_help")}</div>

        ${i.length?i.map((r,s)=>this._renderEntity(r,s,i.length)):m`<div class="help empty">${d(t,"editor.no_entities")}</div>`}

        ${qe(this._addKey,m`<ha-form
            .hass=${t}
            .data=${{}}
            .schema=${[{name:"entity",selector:{entity:{domain:"climate",exclude_entities:o}}}]}
            .computeLabel=${()=>d(t,"editor.add_entity")}
            @value-changed=${this._addEntity}
          ></ha-form>`)}

        <div class="title sep">${d(t,"editor.sensor")}</div>
        <div class="help">${d(t,"editor.sensor_help")}</div>
        <ha-form
          .hass=${t}
          .data=${this._sensorData()}
          .schema=${this._sensorSchema()}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._sensorChanged}
        ></ha-form>

        <ha-form
          class="general"
          .hass=${t}
          .data=${this._generalData()}
          .schema=${this._generalSchema()}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._generalChanged}
        ></ha-form>

        ${this._section("s:buttons",d(t,"editor.section.buttons"),()=>this._renderButtonsStyle(),St(this._config,"button_",!1)?d(t,"editor.customized"):void 0)}
        ${this._section("s:colors",d(t,"editor.section.colors"),()=>this._renderColors(),[...te,...Qt].some(r=>this._colorEntry(r).overridden)?d(t,"editor.customized"):void 0)}
      </div>
    `}_renderEntity(t,i,o){let r=`e:${i}`,s=this._open.has(r),a=this.hass?.states[t.entity];return m`
      <div class="ecard">
        <div class="ehead">
          <span class="prio" title=${d(this.hass,"editor.priority")}>${i+1}</span>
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
        ${s?m`<div class="modes">
              <div class="help">${d(this.hass,"editor.modes_title")}</div>
              ${Ve(a).map(l=>this._renderMode(t,i,l))}
            </div>`:h}
      </div>
    `}_scaleData(t,i){let o=t.scale?.[i],r=this._config;return{min:o?.min??r.min??y.min,max:o?.max??r.max??y.max}}_scaleChanged(t,i,o){o.stopPropagation();let r=this._config,s=r.entities[t],a=this._scaleData(s,i),l={...s.scale??{}},c={...l[i]??{}};for(let f of["min","max"]){let g=o.detail.value[f];if(g===a[f])continue;let _=typeof g=="number"?g:Number(g);g==null||g===""||!Number.isFinite(_)?delete c[f]:c[f]=_}Object.keys(c).length?l[i]=c:delete l[i];let p={...s,scale:l};Object.keys(l).length||delete p.scale;let u=[...r.entities];u[t]=p,this._emit({...r,entities:u})}_resetScale(t,i){let o=this._config,r=o.entities[t],s={...r.scale??{}};delete s[i];let a={...r,scale:s};Object.keys(s).length||delete a.scale;let l=[...o.entities];l[t]=a,this._emit({...o,entities:l})}_renderScale(t,i,o){if(this._config?.scale_mode!=="per_mode")return h;let r=this.hass,s=t.scale?.[o];return m`
      <div class="subtitle">${d(r,"editor.mode_scale")}</div>
      <div class="help">${d(r,"editor.mode_scale_help")}</div>
      <ha-form
        .hass=${r}
        .data=${this._scaleData(t,o)}
        .schema=${[{type:"grid",name:"",schema:[{name:"min",selector:{number:{mode:"box",step:.5}}},{name:"max",selector:{number:{mode:"box",step:.5}}}]}]}
        .computeLabel=${this._computeLabel}
        @value-changed=${a=>this._scaleChanged(i,o,a)}
      ></ha-form>
      ${s?m`<div class="row">
            <button class="btn ghost" type="button" @click=${()=>this._resetScale(i,o)}>
              <ha-icon icon="mdi:restore"></ha-icon>${d(r,"editor.scale_use_global")}
            </button>
          </div>`:h}
    `}_renderMode(t,i,o){let r=this.hass,s=`e:${i}:m:${o}`,a=this._open.has(s),l=t.modes?.[o],c=P(this._config?.colors?.[o],at[o]??"#888"),p=l===void 0?Mt(o,this._targetModes).length?d(r,"editor.buttons_default"):d(r,"editor.buttons_none"):l.length?d(r,"editor.buttons_count",{n:l.length}):d(r,"editor.buttons_none");return m`
      <div class="mode">
        <button class="mhead" type="button" @click=${()=>this._toggle(s)} aria-expanded=${a}>
          <span class="cdot" style="background:${c}"></span>
          <span class="mname">${Tt(r,o)}</span>
          <span class="msum">${p}</span>
          <ha-icon .icon=${a?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
        </button>
        ${a?m`<div class="mbody">
              ${this._renderScale(t,i,o)}
              ${l===void 0?m`<button class="btn" type="button" @click=${()=>this._setButtons(i,o,u=>u)}>
                    ${d(r,"editor.customize")}
                  </button>`:m`
                    ${l.map((u,f)=>this._renderButtonEditor(i,o,u,f,l.length))}
                    <div class="row">
                      <button
                        class="btn"
                        type="button"
                        @click=${()=>this._setButtons(i,o,u=>[...u,{type:"custom",icon:"mdi:gesture-tap"}])}
                      >
                        <ha-icon icon="mdi:plus"></ha-icon>${d(r,"editor.add_button")}
                      </button>
                      <button class="btn ghost" type="button" @click=${()=>this._setButtons(i,o,()=>{})}>
                        ${d(r,"editor.reset_default")}
                      </button>
                    </div>
                  `}
            </div>`:h}
      </div>
    `}_renderButtonEditor(t,i,o,r,s){return m`
      <div class="brow">
        <div class="bhead">
          <span class="grow">${d(this.hass,"editor.pill",{n:r+1})}</span>
          ${this._icon("mdi:arrow-up","editor.move_up",()=>this._moveButton(t,i,r,-1),r===0)}
          ${this._icon("mdi:arrow-down","editor.move_down",()=>this._moveButton(t,i,r,1),r===s-1)}
          ${this._icon("mdi:delete-outline","editor.remove",()=>{this._closePillPanels(t,i),this._setButtons(t,i,a=>a.filter((l,c)=>c!==r))})}
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${this._buttonData(o)}
          .schema=${this._buttonSchema(o,i)}
          .computeLabel=${this._computeLabel}
          @value-changed=${a=>this._buttonChanged(t,i,r,a)}
        ></ha-form>
        ${this._renderPillStyle(t,i,o,r)}
      </div>
    `}_pillStyleChanged(t,i,o,r){r.stopPropagation(),this._setButtons(t,i,s=>{let a=s[o],l=nt(a,"",this._buttonBase,!1),c=Yt(a,"",r.detail.value,l,!1);return s.map((p,u)=>u===o?c:p)})}_pillColorChanged(t,i,o,r,s){this._setButtons(t,i,a=>a.map((l,c)=>{if(c!==o)return l;let p={...l};return s===void 0?delete p[r]:p[r]=s,p}))}_resetPillStyle(t,i,o){this._setButtons(t,i,r=>r.map((s,a)=>a===o?Jt(s,"",!1,!0):s))}_renderPillStyle(t,i,o,r){let s=this.hass,a=o,l=St(a,"",!0),c=(p,u,f)=>{let g=this._colorEntry(f).value,_=a[p];return m`<arco-climate-color-field
        .label=${d(s,u)}
        .value=${_===void 0?g:Gt(_)??P(_,g)}
        .overridden=${_!==void 0}
        .resetLabel=${d(s,"editor.inherit")}
        .alphaLabel=${d(s,"editor.opacity")}
        @color-changed=${v=>this._pillColorChanged(t,i,r,p,v.detail.value)}
        @color-reset=${()=>this._pillColorChanged(t,i,r,p,void 0)}
      ></arco-climate-color-field>`};return this._section(`e:${t}:m:${i}:p:${r}`,d(s,"editor.pill_style"),()=>m`
        <div class="help">${d(s,"editor.pill_style_help")}</div>
        <ha-form
          .hass=${s}
          .data=${nt(a,"",this._buttonBase,!1)}
          .schema=${this._styleSchema(!1)}
          .computeLabel=${this._styleLabel}
          @value-changed=${p=>this._pillStyleChanged(t,i,r,p)}
        ></ha-form>
        ${c("background","editor.color.button","button")}
        ${c("color","editor.color.button_text","button_text")}
        ${l?m`<div class="row">
              <button class="btn ghost" type="button" @click=${()=>this._resetPillStyle(t,i,r)}>
                <ha-icon icon="mdi:restore"></ha-icon>${d(s,"editor.inherit_all")}
              </button>
            </div>`:h}
      `,l?d(s,"editor.customized"):void 0)}};ct.properties={hass:{attribute:!1},_config:{state:!0},_open:{state:!0},_addKey:{state:!0}},ct.styles=B`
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
  `;customElements.get("arco-climate-editor")||customElements.define("arco-climate-editor",ct);var vi=700,$i=5e3,dt=class extends w{constructor(){super(...arguments);this._watched=[]}static getConfigElement(){return document.createElement("arco-climate-editor")}static getStubConfig(t){return{type:"custom:arco-climate",entities:Object.keys(t?.states??{}).filter(o=>o.startsWith("climate.")).slice(0,2).map(o=>({entity:o}))}}setConfig(t){this._config=Le(t);let i=new Set;this._config.temperature_entity&&i.add(this._config.temperature_entity);for(let o of this._config.entities){i.add(o.entity);for(let r of Object.values(o.modes??{}))for(let s of r??[])s.type==="custom"&&s.entity&&i.add(s.entity)}this._watched=[...i]}getCardSize(){return 6}getGridOptions(){return{columns:6,rows:"auto",min_columns:2}}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._commitTimer),window.clearTimeout(this._clearTimer)}shouldUpdate(t){if(!this._config)return!1;if(t.has("_config")||t.has("_pending"))return!0;let i=t.get("hass");return!i||!this.hass||i.language!==this.hass.language?!0:this._watched.some(o=>i.states[o]!==this.hass.states[o])}willUpdate(t){t.has("hass")&&this._pending?.sent&&this._reconcilePending()}_reconcilePending(){let t=this._pending,i=t&&this.hass?.states[t.entityId];if(!t||!i)return;Object.entries(t.values).every(([r,s])=>Math.abs(b(i.attributes?.[r])-s)<1e-6)&&(window.clearTimeout(this._clearTimer),this._pending=void 0)}_effectiveState(t){let i=t.stateObj,o=this._pending;return!i||!o||o.entityId!==i.entity_id?i:{...i,attributes:{...i.attributes,...o.values}}}_step(t,i){let o=this._config,r=this.hass,s=this._effectiveState(t);if(!o||!r||!s)return;let a=Zt(s,t.mode,o.target_modes);if(a.kind==="none")return;let l=x(i.step)&&i.step>0?i.step:Ue(s,r),c=i.type==="setpoint_up"?1:-1,p=b(s.attributes.min_temp),u=b(s.attributes.max_temp),f=v=>K(v,Number.isFinite(p)?p:-1/0,Number.isFinite(u)?u:1/0),g=v=>f(Pe(v+c*l,l)),_={};if(a.kind==="single")_.temperature=g(a.value);else{let v=i.target??"both",V=v==="high"?a.low:g(a.low),$=v==="low"?a.high:g(a.high);V>$&&(v==="low"?V=$:$=V),_.target_temp_low=V,_.target_temp_high=$}this._pending={entityId:t.entityConfig.entity,values:_,sent:!1},window.clearTimeout(this._commitTimer),window.clearTimeout(this._clearTimer),this._commitTimer=window.setTimeout(()=>this._commit(),vi)}_commit(){let t=this._pending;!t||!this.hass||(this._pending={...t,sent:!0},this._clearTimer=window.setTimeout(()=>this._pending=void 0,$i),Promise.resolve(this.hass.callService("climate","set_temperature",{entity_id:t.entityId,...t.values})).catch(()=>{window.clearTimeout(this._clearTimer),this._pending=void 0}))}render(){let t=this._config;if(!t.entities.length)return m`<ha-card><div class="empty">${d(this.hass,"card.empty")}</div></ha-card>`;let i=Ne(t,this.hass),o=this._effectiveState(i),r=He(t,this.hass,i),s=Zt(o,i.mode,t.target_modes),a=s.kind==="single"?[s.value]:s.kind==="range"?[s.low,s.high]:[],l=Oe(t,i.entityConfig,i.mode),c=Se({min:l.min,max:l.max,sweep:t.arc_angle,current:r,targets:a}),p=t.colors[i.mode]??t.colors.off,u=r===void 0?void 0:Fe(r,t.decimals),f=Ie(i.entityConfig,i.mode,t.target_modes),_=`${t.temperature_entity?this.hass?.states?.[t.temperature_entity]?.attributes?.friendly_name??t.temperature_entity:o?.attributes?.friendly_name??i.entityConfig.entity}: ${u?`${u.int}${u.dec?"."+u.dec:""}`:d(this.hass,"card.no_value")}`,v={};for(let $ of Et){let ee=t.ui_colors[$];ee&&(v[`--cac-${ot[$]}`]=ee)}t.max_size>0&&(v["--cac-max"]=`${t.max_size}px`);let V=De(t,i)?m`<div
          class="glow"
          style=${I({"box-shadow":`0 0 ${E(t.glow.size)} 0 color-mix(in srgb, ${p} ${t.glow.opacity}%, transparent)`})}
        ></div>`:h;return m`
      <ha-card style=${I(v)}>
        <div class="outer">
          <div class="box">
            <div
              class="wrap"
              style=${I({"--cac-fs":String(t.font_size),"--cac-scale":String(1-2*t.padding/100)})}
            >
              ${V}
              <svg viewBox="0 0 100 100" role="img" aria-label=${_}>
                <circle class="disc" cx="50" cy="50" r="50"></circle>
                <path class="track" d=${c.track}></path>
                ${c.fill?$t`<path class="fill" d=${c.fill} style=${I({stroke:p})}></path>`:h}
                ${c.targets.map($=>$t`<circle class="tdot" cx=${$.x} cy=${$.y} r=${2}></circle>`)}
                ${c.current?$t`<circle class="dot" cx=${c.current.x} cy=${c.current.y} r=${2}></circle>`:h}
              </svg>

              <div
                class="center"
                role="button"
                tabindex="0"
                aria-label=${d(this.hass,"card.more_info")}
                @click=${()=>this._moreInfo(i)}
                @keydown=${$=>($.key==="Enter"||$.key===" ")&&this._moreInfo(i)}
              >
                ${u?m`<span class="int">${u.int}${u.dec?m`<span class="dec ${t.decimals_position}">${u.dec}</span>`:h}</span>`:m`<span class="int">${d(this.hass,"card.no_value")}</span>`}
              </div>

              ${f.length?m`<div class="pills" style=${I({gap:E(t.button.gap)})}>
                    ${f.map($=>this._renderButton($,i,s.kind!=="none"))}
                  </div>`:h}
            </div>
          </div>
        </div>
      </ha-card>
    `}_pillStyle(t){let i=Te(this._config.button,t),o=i.radius,r={"min-width":E(i.width),height:E(i.height),"font-size":E(i.font_size),"--cac-icon":E(i.icon_size),"border-radius":`${E(o.top_left)} ${E(o.top_right)} ${E(o.bottom_right)} ${E(o.bottom_left)}`};return i.background&&(r["background-color"]=i.background),i.color&&(r.color=i.color),I(r)}_moreInfo(t){G(this,"hass-more-info",{entityId:t.entityConfig.entity})}_renderButton(t,i,o){if(t.type==="custom")return this._renderCustom(t);let r=t.type==="setpoint_up";return m`<button
      class="pill"
      style=${this._pillStyle(t)}
      ?disabled=${!o}
      aria-label=${d(this.hass,r?"card.step_up":"card.step_down")}
      @click=${()=>this._step(i,t)}
    >
      <ha-icon .icon=${t.icon??(r?"mdi:plus":"mdi:minus")}></ha-icon>
    </button>`}_renderCustom(t){let i=this.hass,o=t.entity?i.states[t.entity]:void 0,a=[(t.show_state??!!t.entity)&&t.entity?this._valueText(t,o):"",t.text].filter(Boolean).join(" "),l=t.tap_action??(t.entity?{action:"more-info"}:void 0);return m`<button
      class="pill"
      style=${this._pillStyle(t)}
      aria-label=${a||t.icon||""}
      @click=${c=>{we(c.currentTarget)||jt(this,i,l,t.entity)}}
      @pointerdown=${c=>xe(c.currentTarget,t.hold_action?()=>jt(this,i,t.hold_action,t.entity):void 0)}
      @pointerup=${c=>wt(c.currentTarget)}
      @pointercancel=${c=>wt(c.currentTarget)}
      @pointerleave=${c=>wt(c.currentTarget)}
      @contextmenu=${c=>t.hold_action&&c.preventDefault()}
    >
      ${t.icon?m`<ha-icon .icon=${t.icon}></ha-icon>`:h}
      ${a?m`<span class="label">${a}</span>`:h}
    </button>`}_valueText(t,i){if(!i)return d(this.hass,"card.no_value");let o=t.attribute?i.attributes?.[t.attribute]:i.state;if(o==null)return d(this.hass,"card.no_value");let r=b(o),s;return Number.isFinite(r)?s=new Intl.NumberFormat(Rt(this.hass),{maximumFractionDigits:1}).format(r):!t.attribute&&this.hass?.formatEntityState?s=this.hass.formatEntityState(i):s=String(o),s+(t.unit??"")}};dt.styles=ze,dt.properties={hass:{attribute:!1},_config:{state:!0},_pending:{state:!0}};customElements.get("arco-climate")||customElements.define("arco-climate",dt);var Pt=window;Pt.customCards=Pt.customCards||[];Pt.customCards.some(n=>n.type==="arco-climate")||Pt.customCards.push({type:"arco-climate",name:"Climate",description:d(void 0,"card.description"),preview:!0});console.info("%c ARCO-CLIMATE %c v1.1.0 ","color:#fff;background:#3da5ff;font-weight:700;border-radius:3px 0 0 3px","color:#3da5ff;background:#222;font-weight:700;border-radius:0 3px 3px 0");export{dt as ArcoClimate};
