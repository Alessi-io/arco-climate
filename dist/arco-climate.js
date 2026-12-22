var Ce=globalThis,Ee=Ce.ShadowRoot&&(Ce.ShadyCSS===void 0||Ce.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Qe=Symbol(),vt=new WeakMap,re=class{constructor(o,e,t){if(this._$cssResult$=!0,t!==Qe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=o,this.t=e}get styleSheet(){let o=this.o,e=this.t;if(Ee&&o===void 0){let t=e!==void 0&&e.length===1;t&&(o=vt.get(e)),o===void 0&&((this.o=o=new CSSStyleSheet).replaceSync(this.cssText),t&&vt.set(e,o))}return o}toString(){return this.cssText}},Ae=n=>new re(typeof n=="string"?n:n+"",void 0,Qe),O=(n,...o)=>{let e=n.length===1?n[0]:o.reduce((t,i,r)=>t+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[r+1],n[0]);return new re(e,n,Qe)},$t=(n,o)=>{if(Ee)n.adoptedStyleSheets=o.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of o){let t=document.createElement("style"),i=Ce.litNonce;i!==void 0&&t.setAttribute("nonce",i),t.textContent=e.cssText,n.appendChild(t)}},et=Ee?n=>n:n=>n instanceof CSSStyleSheet?(o=>{let e="";for(let t of o.cssRules)e+=t.cssText;return Ae(e)})(n):n;var{is:xo,defineProperty:wo,getOwnPropertyDescriptor:Co,getOwnPropertyNames:Eo,getOwnPropertySymbols:Ao,getPrototypeOf:So}=Object,Se=globalThis,xt=Se.trustedTypes,ko=xt?xt.emptyScript:"",Ro=Se.reactiveElementPolyfillSupport,se=(n,o)=>n,tt={toAttribute(n,o){switch(o){case Boolean:n=n?ko:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,o){let e=n;switch(o){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},Ct=(n,o)=>!xo(n,o),wt={attribute:!0,type:String,converter:tt,reflect:!1,useDefault:!1,hasChanged:Ct};Symbol.metadata??=Symbol("metadata"),Se.litPropertyMetadata??=new WeakMap;var L=class extends HTMLElement{static addInitializer(o){this._$Ei(),(this.l??=[]).push(o)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(o,e=wt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(o)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(o,e),!e.noAccessor){let t=Symbol(),i=this.getPropertyDescriptor(o,t,e);i!==void 0&&wo(this.prototype,o,i)}}static getPropertyDescriptor(o,e,t){let{get:i,set:r}=Co(this.prototype,o)??{get(){return this[e]},set(s){this[e]=s}};return{get:i,set(s){let a=i?.call(this);r?.call(this,s),this.requestUpdate(o,a,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(o){return this.elementProperties.get(o)??wt}static _$Ei(){if(this.hasOwnProperty(se("elementProperties")))return;let o=So(this);o.finalize(),o.l!==void 0&&(this.l=[...o.l]),this.elementProperties=new Map(o.elementProperties)}static finalize(){if(this.hasOwnProperty(se("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(se("properties"))){let e=this.properties,t=[...Eo(e),...Ao(e)];for(let i of t)this.createProperty(i,e[i])}let o=this[Symbol.metadata];if(o!==null){let e=litPropertyMetadata.get(o);if(e!==void 0)for(let[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let i=this._$Eu(e,t);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(o){let e=[];if(Array.isArray(o)){let t=new Set(o.flat(1/0).reverse());for(let i of t)e.unshift(et(i))}else o!==void 0&&e.push(et(o));return e}static _$Eu(o,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof o=="string"?o.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(o=>this.enableUpdating=o),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(o=>o(this))}addController(o){(this._$EO??=new Set).add(o),this.renderRoot!==void 0&&this.isConnected&&o.hostConnected?.()}removeController(o){this._$EO?.delete(o)}_$E_(){let o=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(o.set(t,this[t]),delete this[t]);o.size>0&&(this._$Ep=o)}createRenderRoot(){let o=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return $t(o,this.constructor.elementStyles),o}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(o=>o.hostConnected?.())}enableUpdating(o){}disconnectedCallback(){this._$EO?.forEach(o=>o.hostDisconnected?.())}attributeChangedCallback(o,e,t){this._$AK(o,t)}_$ET(o,e){let t=this.constructor.elementProperties.get(o),i=this.constructor._$Eu(o,t);if(i!==void 0&&t.reflect===!0){let r=(t.converter?.toAttribute!==void 0?t.converter:tt).toAttribute(e,t.type);this._$Em=o,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(o,e){let t=this.constructor,i=t._$Eh.get(o);if(i!==void 0&&this._$Em!==i){let r=t.getPropertyOptions(i),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:tt;this._$Em=i;let a=s.fromAttribute(e,r.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(o,e,t,i=!1,r){if(o!==void 0){let s=this.constructor;if(i===!1&&(r=this[o]),t??=s.getPropertyOptions(o),!((t.hasChanged??Ct)(r,e)||t.useDefault&&t.reflect&&r===this._$Ej?.get(o)&&!this.hasAttribute(s._$Eu(o,t))))return;this.C(o,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(o,e,{useDefault:t,reflect:i,wrapped:r},s){t&&!(this._$Ej??=new Map).has(o)&&(this._$Ej.set(o,s??e??this[o]),r!==!0||s!==void 0)||(this._$AL.has(o)||(this.hasUpdated||t||(e=void 0),this._$AL.set(o,e)),i===!0&&this._$Em!==o&&(this._$Eq??=new Set).add(o))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let o=this.scheduleUpdate();return o!=null&&await o,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[i,r]of t){let{wrapped:s}=r,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,r,a)}}let o=!1,e=this._$AL;try{o=this.shouldUpdate(e),o?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw o=!1,this._$EM(),t}o&&this._$AE(e)}willUpdate(o){}_$AE(o){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(o)),this.updated(o)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(o){return!0}update(o){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(o){}firstUpdated(o){}};L.elementStyles=[],L.shadowRootOptions={mode:"open"},L[se("elementProperties")]=new Map,L[se("finalized")]=new Map,Ro?.({ReactiveElement:L}),(Se.reactiveElementVersions??=[]).push("2.1.2");var it=globalThis,Et=n=>n,ke=it.trustedTypes,At=ke?ke.createPolicy("lit-html",{createHTML:n=>n}):void 0,nt="$lit$",P=`lit$${Math.random().toFixed(9).slice(2)}$`,rt="?"+P,Mo=`<${rt}>`,W=document,de=()=>W.createComment(""),ce=n=>n===null||typeof n!="object"&&typeof n!="function",st=Array.isArray,zt=n=>st(n)||typeof n?.[Symbol.iterator]=="function",ot=`[ 	
\f\r]`,ae=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,St=/-->/g,kt=/>/g,V=RegExp(`>|${ot}(?:([^\\s"'>=/]+)(${ot}*=${ot}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Rt=/'/g,Mt=/"/g,Bt=/^(?:script|style|textarea|title)$/i,at=n=>(o,...e)=>({_$litType$:n,strings:o,values:e}),m=at(1),Oe=at(2),li=at(3),D=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),Tt=new WeakMap,j=W.createTreeWalker(W,129);function Ot(n,o){if(!st(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return At!==void 0?At.createHTML(o):o}var Lt=(n,o)=>{let e=n.length-1,t=[],i,r=o===2?"<svg>":o===3?"<math>":"",s=ae;for(let a=0;a<e;a++){let d=n[a],u,l,p=-1,f=0;for(;f<d.length&&(s.lastIndex=f,l=s.exec(d),l!==null);)f=s.lastIndex,s===ae?l[1]==="!--"?s=St:l[1]!==void 0?s=kt:l[2]!==void 0?(Bt.test(l[2])&&(i=RegExp("</"+l[2],"g")),s=V):l[3]!==void 0&&(s=V):s===V?l[0]===">"?(s=i??ae,p=-1):l[1]===void 0?p=-2:(p=s.lastIndex-l[2].length,u=l[1],s=l[3]===void 0?V:l[3]==='"'?Mt:Rt):s===Mt||s===Rt?s=V:s===St||s===kt?s=ae:(s=V,i=void 0);let g=s===V&&n[a+1].startsWith("/>")?" ":"";r+=s===ae?d+Mo:p>=0?(t.push(u),d.slice(0,p)+nt+d.slice(p)+P+g):d+P+(p===-2?a:g)}return[Ot(n,r+(n[e]||"<?>")+(o===2?"</svg>":o===3?"</math>":"")),t]},le=class n{constructor({strings:o,_$litType$:e},t){let i;this.parts=[];let r=0,s=0,a=o.length-1,d=this.parts,[u,l]=Lt(o,e);if(this.el=n.createElement(u,t),j.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=j.nextNode())!==null&&d.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let p of i.getAttributeNames())if(p.endsWith(nt)){let f=l[s++],g=i.getAttribute(p).split(P),y=/([.?@])?(.*)/.exec(f);d.push({type:1,index:r,name:y[2],strings:g,ctor:y[1]==="."?Me:y[1]==="?"?Te:y[1]==="@"?ze:q}),i.removeAttribute(p)}else p.startsWith(P)&&(d.push({type:6,index:r}),i.removeAttribute(p));if(Bt.test(i.tagName)){let p=i.textContent.split(P),f=p.length-1;if(f>0){i.textContent=ke?ke.emptyScript:"";for(let g=0;g<f;g++)i.append(p[g],de()),j.nextNode(),d.push({type:2,index:++r});i.append(p[f],de())}}}else if(i.nodeType===8)if(i.data===rt)d.push({type:2,index:r});else{let p=-1;for(;(p=i.data.indexOf(P,p+1))!==-1;)d.push({type:7,index:r}),p+=P.length-1}r++}}static createElement(o,e){let t=W.createElement("template");return t.innerHTML=o,t}};function K(n,o,e=n,t){if(o===D)return o;let i=t!==void 0?e._$Co?.[t]:e._$Cl,r=ce(o)?void 0:o._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(n),i._$AT(n,e,t)),t!==void 0?(e._$Co??=[])[t]=i:e._$Cl=i),i!==void 0&&(o=K(n,i._$AS(n,o.values),i,t)),o}var Re=class{constructor(o,e){this._$AV=[],this._$AN=void 0,this._$AD=o,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(o){let{el:{content:e},parts:t}=this._$AD,i=(o?.creationScope??W).importNode(e,!0);j.currentNode=i;let r=j.nextNode(),s=0,a=0,d=t[0];for(;d!==void 0;){if(s===d.index){let u;d.type===2?u=new X(r,r.nextSibling,this,o):d.type===1?u=new d.ctor(r,d.name,d.strings,this,o):d.type===6&&(u=new Be(r,this,o)),this._$AV.push(u),d=t[++a]}s!==d?.index&&(r=j.nextNode(),s++)}return j.currentNode=W,i}p(o){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(o,t,e),e+=t.strings.length-2):t._$AI(o[e])),e++}},X=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(o,e,t,i){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=o,this._$AB=e,this._$AM=t,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let o=this._$AA.parentNode,e=this._$AM;return e!==void 0&&o?.nodeType===11&&(o=e.parentNode),o}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(o,e=this){o=K(this,o,e),ce(o)?o===h||o==null||o===""?(this._$AH!==h&&this._$AR(),this._$AH=h):o!==this._$AH&&o!==D&&this._(o):o._$litType$!==void 0?this.$(o):o.nodeType!==void 0?this.T(o):zt(o)?this.k(o):this._(o)}O(o){return this._$AA.parentNode.insertBefore(o,this._$AB)}T(o){this._$AH!==o&&(this._$AR(),this._$AH=this.O(o))}_(o){this._$AH!==h&&ce(this._$AH)?this._$AA.nextSibling.data=o:this.T(W.createTextNode(o)),this._$AH=o}$(o){let{values:e,_$litType$:t}=o,i=typeof t=="number"?this._$AC(o):(t.el===void 0&&(t.el=le.createElement(Ot(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===i)this._$AH.p(e);else{let r=new Re(i,this),s=r.u(this.options);r.p(e),this.T(s),this._$AH=r}}_$AC(o){let e=Tt.get(o.strings);return e===void 0&&Tt.set(o.strings,e=new le(o)),e}k(o){st(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,i=0;for(let r of o)i===e.length?e.push(t=new n(this.O(de()),this.O(de()),this,this.options)):t=e[i],t._$AI(r),i++;i<e.length&&(this._$AR(t&&t._$AB.nextSibling,i),e.length=i)}_$AR(o=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);o!==this._$AB;){let t=Et(o).nextSibling;Et(o).remove(),o=t}}setConnected(o){this._$AM===void 0&&(this._$Cv=o,this._$AP?.(o))}},q=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(o,e,t,i,r){this.type=1,this._$AH=h,this._$AN=void 0,this.element=o,this.name=e,this._$AM=i,this.options=r,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=h}_$AI(o,e=this,t,i){let r=this.strings,s=!1;if(r===void 0)o=K(this,o,e,0),s=!ce(o)||o!==this._$AH&&o!==D,s&&(this._$AH=o);else{let a=o,d,u;for(o=r[0],d=0;d<r.length-1;d++)u=K(this,a[t+d],e,d),u===D&&(u=this._$AH[d]),s||=!ce(u)||u!==this._$AH[d],u===h?o=h:o!==h&&(o+=(u??"")+r[d+1]),this._$AH[d]=u}s&&!i&&this.j(o)}j(o){o===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,o??"")}},Me=class extends q{constructor(){super(...arguments),this.type=3}j(o){this.element[this.name]=o===h?void 0:o}},Te=class extends q{constructor(){super(...arguments),this.type=4}j(o){this.element.toggleAttribute(this.name,!!o&&o!==h)}},ze=class extends q{constructor(o,e,t,i,r){super(o,e,t,i,r),this.type=5}_$AI(o,e=this){if((o=K(this,o,e,0)??h)===D)return;let t=this._$AH,i=o===h&&t!==h||o.capture!==t.capture||o.once!==t.once||o.passive!==t.passive,r=o!==h&&(t===h||i);i&&this.element.removeEventListener(this.name,this,t),r&&this.element.addEventListener(this.name,this,o),this._$AH=o}handleEvent(o){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,o):this._$AH.handleEvent(o)}},Be=class{constructor(o,e,t){this.element=o,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(o){K(this,o)}},Pt={M:nt,P,A:rt,C:1,L:Lt,R:Re,D:zt,V:K,I:X,H:q,N:Te,U:ze,B:Me,F:Be},To=it.litHtmlPolyfillSupport;To?.(le,X),(it.litHtmlVersions??=[]).push("3.3.3");var Dt=(n,o,e)=>{let t=e?.renderBefore??o,i=t._$litPart$;if(i===void 0){let r=e?.renderBefore??null;t._$litPart$=i=new X(o.insertBefore(de(),r),r,void 0,e??{})}return i._$AI(n),i};var dt=globalThis,x=class extends L{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let o=super.createRenderRoot();return this.renderOptions.renderBefore??=o.firstChild,o}update(o){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(o),this._$Do=Dt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return D}};x._$litElement$=!0,x.finalized=!0,dt.litElementHydrateSupport?.({LitElement:x});var zo=dt.litElementPolyfillSupport;zo?.({LitElement:x});(dt.litElementVersions??=[]).push("4.2.2");var Ht={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Le=n=>(...o)=>({_$litDirective$:n,values:o}),Q=class{constructor(o){}get _$AU(){return this._$AM._$AU}_$AT(o,e,t){this._$Ct=o,this._$AM=e,this._$Ci=t}_$AS(o,e){return this.update(o,e)}update(o,e){return this.render(...e)}};var Nt="important",Bo=" !"+Nt,H=Le(class extends Q{constructor(n){if(super(n),n.type!==Ht.ATTRIBUTE||n.name!=="style"||n.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(n){return Object.keys(n).reduce((o,e)=>{let t=n[e];return t==null?o:o+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${t};`},"")}update(n,[o]){let{style:e}=n.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(o)),this.render(o);for(let t of this.ft)o[t]==null&&(this.ft.delete(t),t.includes("-")?e.removeProperty(t):e[t]=null);for(let t in o){let i=o[t];if(i!=null){this.ft.add(t);let r=typeof i=="string"&&i.endsWith(Bo);t.includes("-")||r?e.setProperty(t,r?i.slice(0,-11):i,r?Nt:""):e[t]=i}}return D}});function I(n,o,e,t){let i=new CustomEvent(o,{detail:e,bubbles:t?.bubbles??!0,composed:t?.composed??!0});return n.dispatchEvent(i),i}function G(n,o,e,t){if(!e||e.action==="none")return;let i=e.entity??t;switch(e.action){case"more-info":i&&I(n,"hass-more-info",{entityId:i});break;case"toggle":i&&o.callService("homeassistant","toggle",{entity_id:i});break;case"navigate":e.navigation_path&&(history.pushState(null,"",e.navigation_path),I(window,"location-changed",{replace:!1}));break;case"url":e.url_path&&window.open(e.url_path,"_blank","noopener");break;case"perform-action":{let r=e.perform_action;if(!r||!r.includes("."))break;let[s,a]=r.split(".",2);o.callService(s,a,e.data??{},e.target);break}}}var Oo=500,ct=new WeakMap;function Pe(n,o){let e={held:!1,timer:void 0};ct.set(n,e),o&&(e.timer=window.setTimeout(()=>{e.held=!0,o()},Oo))}function ee(n){let o=ct.get(n);o?.timer&&window.clearTimeout(o.timer)}function ue(n){let o=ct.get(n);return o?.held?(o.held=!1,!0):!1}var Ft=n=>Math.round(n*1e3)/1e3;function De(n,o=39.55){let e=n*Math.PI/180;return{x:Ft(50+o*Math.sin(e)),y:Ft(50-o*Math.cos(e))}}function It(n,o,e=39.55){let t=De(n,e),i=De(o,e),r=Math.abs(o-n)>180?1:0,s=o>=n?1:0;return`M ${t.x} ${t.y} A ${e} ${e} 0 ${r} ${s} ${i.x} ${i.y}`}function Ut(n,o,e,t){let i=Math.min(1,Math.max(0,(n-o)/(e-o)));return-t/2+i*t}var Lo=.5;function Vt({min:n,max:o,sweep:e,current:t,targets:i=[],full:r=!1}){let s=-e/2,a=e/2,d={track:It(s,a),targets:[]},u=t===void 0?void 0:Ut(t,n,o,e);u!==void 0&&(d.current=De(u));let l=i.map(g=>Ut(g,n,o,e));d.targets=l.map(g=>De(g));let p,f;return l.length===1&&u!==void 0?(p=u,f=l[0]):l.length===2&&(p=Math.min(l[0],l[1]),f=Math.max(l[0],l[1])),r?d.fill=d.track:p!==void 0&&f!==void 0&&Math.abs(f-p)>=Lo&&(d.fill=It(Math.min(p,f),Math.max(p,f))),d}var Ne=["background","disc","track","dot","target_dot","text","button","button_text","border"],pe={background:"#00000000",disc:"#0a0a0d",track:"#252529",dot:"#ffffff",target_dot:"#ffffff",text:"#ffffff",button:"#34343a",button_text:"#ffffff",border:"#242529"},he={background:"bg",disc:"disc",track:"track",dot:"dot",target_dot:"target-dot",text:"text",button:"pill",button_text:"pill-text",border:"border"},te=["top_left","top_right","bottom_right","bottom_left"],Po={width:64,height:48,font_size:17,icon_size:24,gap:6,radius:{top_left:100,top_right:100,bottom_right:100,bottom_left:100},explicit:{radius:{}}},Do=29,He=35,U={enabled:!0,size:56,opacity:80},fe=1,Ho=300;function k(n){return`${Math.round(n/Ho*100*1e4)/1e4}cqw`}function A(n){return typeof n=="number"?n:typeof n=="string"&&n.trim()!==""?Number(n):NaN}function N(n,o,e){return Math.min(e,Math.max(o,n))}var F=(n,o)=>{let e=A(n);return Number.isFinite(e)&&e>0?e:o},jt=(n,o)=>{let e=A(n);return Number.isFinite(e)&&e>=0?e:o};function M(n){if(Array.isArray(n)){if(n.length<3)return;let[i,r,s]=n.slice(0,3).map(A);if(![i,r,s].every(Number.isFinite))return;let a=n.length>=4&&Number.isFinite(A(n[3]))?N(A(n[3]),0,1):1;return{r:N(Math.round(i),0,255),g:N(Math.round(r),0,255),b:N(Math.round(s),0,255),a}}if(typeof n!="string")return;let o=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(n.trim());if(!o)return;let e=o[1];e.length<=4&&(e=e.replace(/./g,i=>i+i));let t=parseInt(e.slice(0,6),16);return{r:t>>16&255,g:t>>8&255,b:t&255,a:e.length===8?parseInt(e.slice(6),16)/255:1}}function S({r:n,g:o,b:e,a:t}){let i=s=>N(Math.round(s),0,255).toString(16).padStart(2,"0"),r=Math.round(N(t,0,1)*255);return`#${i(n)}${i(o)}${i(e)}${r>=255?"":i(r)}`}function lt(n){let o=M(n);return o?S(o):void 0}function oe(n,o){let e=M(n),t=M(o);return!e||!t?n===o:S(e)===S(t)}function w(n,o){let e=M(n);return e?S(e):typeof n=="string"&&n.trim()!==""?n.trim():o}function ut(n){if(typeof n=="number"||typeof n=="string"&&n.trim()!==""){let e=A(n);return Number.isFinite(e)?Object.fromEntries(te.map(t=>[t,N(e,0,100)])):{}}let o={};if(n&&typeof n=="object")for(let e of te){let t=A(n[e]);Number.isFinite(t)&&(o[e]=N(t,0,100))}return o}function mt(n,o){return{...o,...ut(n)}}var No=n=>Number.isFinite(A(n))&&A(n)>0;function Fe(n){let o=Po;return{width:F(n.button_width,o.width),height:F(n.button_height,o.height),font_size:F(n.button_font_size,o.font_size),icon_size:F(n.button_icon_size,o.icon_size),gap:jt(n.button_gap,o.gap),radius:mt(n.button_radius,o.radius),explicit:{...No(n.button_icon_size)?{icon_size:A(n.button_icon_size)}:{},radius:ut(n.button_radius)}}}function pt(n,o){if(!o)return n;let e=n.explicit.radius,t={};o.index>0&&Object.assign(t,{top_left:He,bottom_left:He}),o.index<o.count-1&&Object.assign(t,{top_right:He,bottom_right:He});let i={...n.radius};for(let s of te)t[s]!==void 0&&e[s]===void 0&&(i[s]=t[s]);let r=o.step&&n.explicit.icon_size===void 0?Do:n.icon_size;return{...n,radius:i,icon_size:r}}function Wt(n,o,e){let t=pt(n,e),i=F(o?.width,t.width),r=F(o?.height,t.height),s=mt(o?.radius,t.radius),a=Math.min(i,r)/2,d=Object.fromEntries(te.map(u=>[u,s[u]/100*a]));return{width:i,height:r,font_size:F(o?.font_size,t.font_size),icon_size:F(o?.icon_size,t.icon_size),radius:d,background:o?.background!==void 0&&w(o.background,"")||void 0,color:o?.color!==void 0&&w(o.color,"")||void 0}}var me=["width","height","font_size","icon_size"];function ge(n,o,e,t){let i=n??{},r={};for(let a of me)r[a]=F(i[o+a],e[a]);t&&(r.gap=jt(i[`${o}gap`],e.gap));let s=mt(i[`${o}radius`],e.radius);for(let a of te)r[`radius_${a}`]=s[a];return r}function ht(n,o,e,t,i){let r={...n},s=i?[...me,"gap"]:[...me];for(let d of s){if(e[d]===t[d])continue;let u=A(e[d]);Number.isFinite(u)&&(d==="gap"?u>=0:u>0)?r[o+d]=u:delete r[o+d]}let a={...ut(r[`${o}radius`])};for(let d of te){let u=`radius_${d}`;if(e[u]===t[u])continue;let l=A(e[u]);Number.isFinite(l)?a[d]=N(l,0,100):delete a[d]}return Object.keys(a).length?r[`${o}radius`]=a:delete r[`${o}radius`],r}function ft(n,o,e,t=!1){let i={...n};for(let r of[...me,"radius",...e?["gap"]:[]])delete i[o+r];return t&&(delete i.background,delete i.color),i}function Ie(n,o,e){if(!n)return!1;let t=[...me,"gap","radius"].map(i=>o+i);return e&&t.push("background","color"),t.some(i=>n[i]!==void 0)}var T=n=>Ae(`var(--cac-${he[n]}, var(--arco-climate-card-${he[n]}, ${pe[n]}))`),Kt=O`
  :host {
    display: block;
    height: 100%;
  }

  ha-card {
    display: block;
    height: 100%;
    box-sizing: border-box;
    background: ${T("background")};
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
    color: ${T("text")};
    font-family: var(--primary-font-family, Roboto, 'Helvetica Neue', Arial, sans-serif);
    -webkit-tap-highlight-color: transparent;
    user-select: none;
  }

  /* ---------- optional border: a ring on the outer edge of the circle ----------
     It is drawn over the edge of the disc, so it does not change the size of the circle.
     The thickness (--cac-border-w) is 0px unless border is true. */
  .wrap::after {
    content: '';
    position: absolute;
    inset: 0;
    box-sizing: border-box;
    border-radius: 50%;
    border: var(--cac-border-w, 0px) solid ${T("border")};
    pointer-events: none;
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
    fill: ${T("disc")};
  }
  .track,
  .fill {
    fill: none;
    stroke-width: 6.25;
    stroke-linecap: round;
  }
  .track {
    stroke: ${T("track")};
  }
  .dot {
    fill: ${T("dot")};
  }
  .tdot {
    fill: ${T("target_dot")};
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
    color: ${T("text")};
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
    background-color: ${T("button")};
    color: ${T("button_text")};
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
`;var Ue={"card.modes.name":"Arco - Modes Selector","card.modes.description":"A bar with buttons to select hvac mode: a sub-menu picks the device when several offer the same mode.","editor.m.entity":"Climate entity","editor.m.name":"Name in the menu","editor.m.icon":"Icon","editor.m.tap_action":"Tap action (default = automatic)","editor.m.hold_action":"Hold action","editor.m.modes":"Buttons","editor.m.button_width":"Button width","editor.m.button_height":"Button height","editor.m.button_gap":"Gap between buttons","editor.m.bar_padding":"Bar padding","editor.m.icon_size":"Icon size","editor.m.menu_font_size":"Sub-menu text size","editor.m.entities_help":"The sub-menus list the devices in this order. Only one device can be on at a time.","editor.m.device_help":"If more then one climate entities has the same hvac mode, set its Name, Icon and Actions that appears in the sub-menus.","editor.m.modes_help":"Pick the hvac modes that get a button.","editor.m.buttons_title":"What each button looks like and does","editor.m.tap_button_help":"Empty = sets the mode (opens the menu when several devices have it). The off button switches all devices off.","editor.m.tap_item_help":"Empty = sets the mode of the button that opened the menu.","editor.m.button_width_help":"Empty = automatic: the bar fills the card with 5 buttons, shorter with fewer, narrower buttons with more.","editor.m.sizes_help":"Button sizes.","editor.m.section.modes":"HVAC modes","editor.m.section.sizes":"Sizes","editor.m.colors_bar":"Bar and buttons","editor.m.colors_menu":"Menu","editor.m.colors_modes":"HVAC modes","editor.m.color.background":"Card background","editor.m.color.bar":"Bar","editor.m.color.icon":"Icons - inactive","editor.m.color.icon_active":"Icons - active","editor.m.color.menu":"Sub-menu background","editor.m.color.menu_text":"Sub-menu text","editor.m.color.menu_icon":"Sub-menu icons","editor.m.color.menu_selected":"Selected item","editor.m.color.menu_selected_text":"Selected item text","editor.m.border_title":"Border","editor.m.border":"Show a border around the bar","editor.m.border_width":"Border thickness","editor.m.color.border":"Border color","card.name":"Arco - Thermostat","card.description":"One thermostat card for all your climate entities, with per-mode customizations.","card.empty":"Add at least one climate entity in the card editor.","card.no_value":"--","card.more_info":"Show details","card.step_down":"Decrease","card.step_up":"Increase","editor.section.devices":"Devices","editor.entities_help":"Climate devices in priority order: when several are on at the same time, the first one in the list is displayed.","editor.add_entity":"Add a climate entity","editor.priority":"Priority","editor.move_up":"Move up","editor.move_down":"Move down","editor.remove":"Remove","editor.expand":"Options","editor.buttons_default":"default (\u2212 / +)","editor.buttons_none":"no buttons","editor.buttons_count":"{n} button(s)","editor.add_button":"Add button","editor.customize":"Customize","editor.reset_default":"Reset to default","editor.pill":"Button {n}","editor.no_entities":"No entities yet. Add one below.","editor.modes_title":"Modes","editor.section.arc":"Arc","editor.mode_scale":"Arc limits for this mode","editor.mode_scale_help":"A mode without its own limits uses the card defaults.","editor.scale_use_global":"Use the default limits","editor.section.number":"Ambient temperature","editor.section.colors":"Styles and colors","editor.sensor":"Temperature sensor","editor.sensor_help":"Source of the current temperature. Leave empty to use the active entity.","editor.temperature_entity":"Temperature entity","editor.temperature_attribute":"Attribute (empty = state)","editor.section.size":"Size and space","editor.section.glow":"Glow","editor.section.buttons":"Buttons style","editor.max_size":"Maximum size (0 = fill the available space)","editor.padding":"Empty space around the card","editor.glow":"Show the colored glow behind the card","editor.glow_size":"Glow size","editor.glow_opacity":"Glow opacity","editor.customized":"customized","editor.restore_default":"Restore default","editor.restore_all_colors":"Restore all default colors","editor.opacity":"Opacity","editor.inherit":"Use the general style","editor.inherit_all":"Use the general style for everything","editor.pill_style":"Buttons style (size, corners, colors)","editor.pill_style_help":"What you change here overrides the general buttons style.","editor.style_help":"Sizes are in px for a 300 px wide card and scale with the card.","editor.colors_help":"Pick the color and its transparency.","editor.colors_components":"Card components:","editor.colors_modes":"Mode colors","editor.border_title":"Border","editor.border":"Show a border around the circle","editor.border_width":"Border thickness","editor.color.border":"Border color","editor.color.background":"Card background","editor.color.disc":"Main circle","editor.color.track":"Arc background","editor.color.dot":"Ambient temperature dot","editor.color.target_dot":"Target temperature dot","editor.color.text":"Temperature text","editor.color.button":"Button background","editor.color.button_text":"Button text and icon","editor.style.width":"Width (grows if the content needs it)","editor.style.height":"Height","editor.style.font_size":"Font size","editor.style.icon_size":"Icon size","editor.style.gap":"Gap between buttons","editor.style.radius_top_left":"Top-left corner","editor.style.radius_top_right":"Top-right corner","editor.style.radius_bottom_left":"Bottom-left corner","editor.style.radius_bottom_right":"Bottom-right corner","editor.min":"Min (\xB0)","editor.max":"Max (\xB0)","editor.arc_angle":"Arc size","editor.font_size":"Font size","editor.decimals":"Decimals shown","editor.decimals_position":"Decimals position","editor.target_modes":"Modes with a setpoint (second dot):","editor.top":"Top","editor.bottom":"Bottom","editor.type":"Type","editor.type.setpoint_down":"Setpoint \u2212","editor.type.setpoint_up":"Setpoint +","editor.type.custom":"Custom (icon / sensor / action)","editor.icon":"Icon","editor.text":"Text","editor.entity":"Entity","editor.attribute":"Attribute (empty = state)","editor.unit":"Unit","editor.show_state":"Show the value","editor.tap_action":"Tap action","editor.hold_action":"Hold action","editor.step":"Step (\xB0)","editor.target":"Setpoint to change","editor.target.both":"Both (default)","editor.target.low":"Low","editor.target.high":"High","mode.off":"Off","mode.heat":"Heat","mode.cool":"Cool","mode.heat_cool":"Heat / Cool","mode.auto":"Auto","mode.dry":"Dry","mode.fan_only":"Fan only"},qt={"card.modes.name":"Arco - Selettore Modalit\xE0","card.modes.description":"Una barra con selettori per ogni modalit\xE0 hvac: un sub-menu permette di scegliere il dispositivo quando pi\xF9 entit\xE0 hanno la stessa modalit\xE0.","editor.m.entity":"Dispositivo climate","editor.m.name":"Nome nel menu","editor.m.icon":"Icona","editor.m.tap_action":"Azione al tocco (vuoto = automatico)","editor.m.hold_action":"Azione al tocco prolungato","editor.m.modes":"Pulsanti","editor.m.button_width":"Larghezza pulsanti","editor.m.button_height":"Altezza pulsanti","editor.m.button_gap":"Distanza tra i pulsanti","editor.m.bar_padding":"Margine interno della barra","editor.m.icon_size":"Dimensione icone","editor.m.menu_font_size":"Dimensione testo del sub-menu","editor.m.entities_help":"I sub-menu elencano i dispositivi in quest'ordine. Pu\xF2 essere acceso un solo dispositivo alla volta.","editor.m.device_help":"Se pi\xF9 dispositivi hanno la stessa hvac mode, impostane Nome, Icona e Azioni visibili nei sub-menu.","editor.m.modes_help":"Scegli le modalit\xE0 hvac che hanno un pulsante.","editor.m.buttons_title":"Aspetto e azioni di ogni pulsante","editor.m.tap_button_help":"Vuoto = imposta la modalit\xE0 (apre il menu se pi\xF9 dispositivi la hanno). Il pulsante off spegne tutti i dispositivi.","editor.m.tap_item_help":"Vuoto = imposta la modalit\xE0 del pulsante che ha aperto il menu.","editor.m.button_width_help":"Vuoto = automatica: con 5 pulsanti la barra riempie la card, con meno \xE8 pi\xF9 corta, con pi\xF9 i pulsanti si restringono.","editor.m.sizes_help":"Dimensioni dei pulsanti.","editor.m.section.modes":"Modalit\xE0 HVAC","editor.m.section.sizes":"Dimensioni","editor.m.colors_bar":"Barra e pulsanti","editor.m.colors_menu":"Menu","editor.m.colors_modes":"Modalit\xE0 HVAC","editor.m.color.background":"Sfondo della card","editor.m.color.bar":"Barra","editor.m.color.icon":"Icone - inattive","editor.m.color.icon_active":"Icone - attive","editor.m.color.menu":"Sfondo del sub-menu","editor.m.color.menu_text":"Testo del sub-menu","editor.m.color.menu_icon":"Icone del sub-menu","editor.m.color.menu_selected":"Elemento selezionato","editor.m.color.menu_selected_text":"Testo dell'elemento selezionato","editor.m.border_title":"Bordo","editor.m.border":"Mostra un bordo attorno alla barra","editor.m.border_width":"Spessore del bordo","editor.m.color.border":"Colore del bordo","card.name":"Arco - Termostato","card.description":"Un unico termostato per tutti i tuoi dispositivi climate, personalizzabile per ogni modalit\xE0.","card.empty":"Aggiungi almeno un'entit\xE0 climate dall'editor della card.","card.no_value":"--","card.more_info":"Mostra dettagli","card.step_down":"Diminuisci","card.step_up":"Aumenta","editor.section.devices":"Dispositivi","editor.entities_help":"Dispositivi climate in ordine di priorit\xE0: se pi\xF9 dispositivi sono accesi contemporaneamente, viene visualizzato il primo della lista.","editor.add_entity":"Aggiungi un dispositivo climate","editor.priority":"Priorit\xE0","editor.move_up":"Sposta su","editor.move_down":"Sposta gi\xF9","editor.remove":"Rimuovi","editor.expand":"Opzioni","editor.buttons_default":"predefiniti (\u2212 / +)","editor.buttons_none":"nessuna pulsante","editor.buttons_count":"{n} pulsante/i","editor.add_button":"Aggiungi pulsante","editor.customize":"Personalizza","editor.reset_default":"Ripristina predefiniti","editor.pill":"Pulsante {n}","editor.no_entities":"Nessun dispositivo. Aggiungine uno qui sotto.","editor.modes_title":"Modalit\xE0","editor.section.arc":"Arco","editor.mode_scale":"Limiti dell'arco per questa modalit\xE0","editor.mode_scale_help":"Una modalit\xE0 senza limiti propri usa quelli predefiniti della card.","editor.scale_use_global":"Usa i limiti predefiniti","editor.section.number":"Temperatura ambiente","editor.section.colors":"Stile e colori","editor.sensor":"Sensore temperatura","editor.sensor_help":"Sensore di temperatura generale. Se lasciato vuoto usa l'entit\xE0 attiva.","editor.temperature_entity":"Sensore di temperatura","editor.temperature_attribute":"Attributo (vuoto = stato)","editor.section.size":"Dimensioni","editor.section.glow":"Glow","editor.section.buttons":"Stile dei pulsanti","editor.max_size":"Dimensione massima ( 0 = riempi lo spazio disponibile)","editor.padding":"Spazio vuoto intorno al termostato","editor.glow":"Mostra il glow dietro al termostato","editor.glow_size":"Dimensione del glow","editor.glow_opacity":"Opacit\xE0 del glow","editor.customized":"personalizzato","editor.restore_default":"Ripristina predefinito","editor.restore_all_colors":"Ripristina i colori predefiniti","editor.opacity":"Opacit\xE0","editor.inherit":"Usa lo stile generale","editor.inherit_all":"Usa lo stile generale per tutto","editor.pill_style":"Stile del pulsante","editor.pill_style_help":"Ci\xF2 che modifichi qui sostituisce lo stile generale dei pulsanti.","editor.style_help":"Le misure sono in px per una card larga 300 px e scalano con la card","editor.colors_help":"Scegli colori e trasparenze","editor.colors_components":"Componenti del termostato","editor.colors_modes":"Colori delle modalit\xE0","editor.border_title":"Bordo","editor.border":"Mostra un bordo attorno al cerchio","editor.border_width":"Spessore del bordo","editor.color.border":"Colore del bordo","editor.color.background":"Sfondo della card","editor.color.disc":"Cerchio","editor.color.track":"Sfondo arco","editor.color.dot":"Pallino temperatura ambiente","editor.color.target_dot":"Pallino temperatura impostata","editor.color.text":"Testo temperatura ambiente","editor.color.button":"Sfondo pulsanti","editor.color.button_text":"Testo e icone pulsanti","editor.style.width":"Larghezza (si allarga se serve)","editor.style.height":"Altezza","editor.style.font_size":"Dimensione testo","editor.style.icon_size":"Dimensione icona","editor.style.gap":"Distanza tra i pulsanti","editor.style.radius_top_left":"Angolo alto sinistra","editor.style.radius_top_right":"Angolo alto destra","editor.style.radius_bottom_left":"Angolo basso sinistra","editor.style.radius_bottom_right":"Angolo basso destra","editor.min":"Minimo","editor.max":"Massimo","editor.arc_angle":"Ampiezza dell\u2019arco","editor.font_size":"Dimensione testo","editor.decimals":"Cifre decimali","editor.decimals_position":"Posizione dei decimali","editor.target_modes":"Modalit\xE0 con temperatura impostabile (secondo pallino):","editor.top":"In alto","editor.bottom":"In basso","editor.type":"Tipo","editor.type.setpoint_down":"Temperatura impostata \u2212","editor.type.setpoint_up":"Temperatura impostata +","editor.type.custom":"Personalizzata (icona / sensore / azione)","editor.icon":"Icona","editor.text":"Testo","editor.entity":"Entit\xE0","editor.attribute":"Attributo (vuoto = stato)","editor.unit":"Unit\xE0","editor.show_state":"Mostra il valore","editor.tap_action":"Azione al tocco","editor.hold_action":"Azione tocco prolungato","editor.step":"Passo (\xB0)","editor.target":"Temperatura da modificare","editor.target.both":"Entrambe (predefinito)","editor.target.low":"Minima","editor.target.high":"Massima","mode.off":"Spento","mode.heat":"Caldo","mode.cool":"Freddo","mode.heat_cool":"Caldo / Freddo","mode.auto":"Auto","mode.dry":"Deumidifica","mode.fan_only":"Ventilazione"};function Ve(n){return(n?.locale?.language??n?.language??"en").toLowerCase().startsWith("it")?"it":"en"}function c(n,o,e){let i=(Ve(n)==="it"?qt:Ue)[o]??Ue[o]??o;if(e)for(let[r,s]of Object.entries(e))i=i.replace(`{${r}}`,String(s));return i}function z(n,o){let e=n?.localize?.(`component.climate.entity_component._.state.${o}`);if(e)return e;let t=`mode.${o}`;return(Ve(n)==="it"?qt:Ue)[t]??Ue[t]??o}var _e=["off","heat","cool","heat_cool","auto","dry","fan_only"],be=["heat","cool","auto","heat_cool"];var E={min:16,max:28,arc_angle:235,font_size:87,decimals:1,decimals_position:"top"},Y={heat:"#E86243",cool:"#3DA5FF",heat_cool:"#9C7BFF",auto:"#DEBA40",dry:"#36997B",fan_only:"#8FA3B8",off:"#6B6F78"};function _(n){return typeof n=="number"?n:typeof n=="string"&&n.trim()!==""?Number(n):NaN}function C(n){return typeof n=="number"&&Number.isFinite(n)}function ie(n,o,e){return Math.min(e,Math.max(o,n))}function Fo(n){let o=String(n);return o.includes("e-")?Number(o.split("e-")[1]):o.split(".")[1]?.length??0}function Gt(n,o){let e=Math.round(n/o)*o;return Number(e.toFixed(Fo(o)))}function gt(n){if(n==null)return[];if(!Array.isArray(n))throw new Error('"entities" must be a list');let o=[];for(let e of n)typeof e=="string"&&e?o.push({entity:e}):e&&typeof e=="object"&&typeof e.entity=="string"&&e.entity&&o.push({...e});return o}function Yt(n,o,e){let t=o?.scale?.[e],i=_(t?.min),r=_(t?.max),s=C(i)?i:n.min,a=C(r)?r:n.max;return a>s?{min:s,max:a}:{min:n.min,max:n.max}}function Jt(n){if(!n||typeof n!="object")throw new Error("Invalid configuration");let o=C(_(n.min))?_(n.min):E.min,e=C(_(n.max))?_(n.max):E.max;if(!(e>o))throw new Error('"max" must be greater than "min"');let t=_(n.arc_angle),i=_(n.font_size),r=_(n.decimals),s={};for(let b of _e)s[b]=w(n.colors?.[b],Y[b]);let a={};for(let b of Ne){let $=w(n.colors?.[b],"");$&&(a[b]=$)}let d=typeof n.temperature_entity=="string"?n.temperature_entity.trim():"",u=typeof n.temperature_attribute=="string"?n.temperature_attribute.trim():"",l=_(n.glow_size),p=_(n.glow_opacity),f=_(n.max_size),g=_(n.padding),y=_(n.border_width);return{entities:gt(n.entities),temperature_entity:d||void 0,temperature_attribute:d&&u?u:void 0,min:o,max:e,arc_angle:C(t)?ie(t,90,340):E.arc_angle,font_size:C(i)&&i>0?i:E.font_size,decimals:C(r)?ie(Math.round(r),0,2):E.decimals,decimals_position:n.decimals_position==="bottom"?"bottom":E.decimals_position,target_modes:Array.isArray(n.target_modes)?n.target_modes.map(String):[...be],glow:{enabled:n.glow===void 0?U.enabled:n.glow!==!1&&String(n.glow)!=="false",size:C(l)&&l>=0?l:U.size,opacity:C(p)?ie(p,0,100):U.opacity},max_size:C(f)&&f>0?f:0,padding:C(g)?ie(g,0,40):0,border:n.border===!0,border_width:C(y)&&y>0?y:fe,button:Fe(n),colors:s,ui_colors:a}}var je=["unavailable","unknown"],Io=["idle","off"];function Zt(n){if(!n||je.includes(n.state)||n.state==="off")return!1;let o=n.attributes?.hvac_action;return typeof o=="string"?!Io.includes(o):!0}function Xt(n,o){if(!n.entities.length)return;let e=n.entities.map((s,a)=>({index:a,entityConfig:s,stateObj:o?.states?.[s.entity]})),t=e.find(s=>Zt(s.stateObj));t||(t=e.find(s=>s.stateObj&&!je.includes(s.stateObj.state)&&s.stateObj.state!=="off")),t||(t=e.find(s=>s.stateObj&&!je.includes(s.stateObj.state))),t||(t=e[0]);let i=t.stateObj?.state,r=i&&!je.includes(i)?i:"off";return{...t,mode:r}}function Uo(n){let o=_(n?.attributes?.current_temperature);return Number.isFinite(o)?o:void 0}function Vo(n,o){if(!n)return;let e;if(o)e=n.attributes?.[o];else{let i=n.entity_id?.split(".")[0];i==="climate"?e=n.attributes?.current_temperature:i==="weather"?e=n.attributes?.temperature:e=n.state}let t=_(e);return Number.isFinite(t)?t:void 0}function Qt(n,o,e){return n.temperature_entity?Vo(o?.states?.[n.temperature_entity],n.temperature_attribute):Uo(e?.stateObj)}function eo(n,o){return n.glow.enabled&&n.glow.opacity>0&&!!o&&Zt(o.stateObj)}function _t(n,o,e){if(!n||!e.includes(o))return{kind:"none"};let t=n.attributes??{},i=_(t.temperature),r=_(t.target_temp_low),s=_(t.target_temp_high);return Number.isFinite(r)&&Number.isFinite(s)&&(o==="heat_cool"||!Number.isFinite(i))?{kind:"range",low:r,high:s}:Number.isFinite(i)?{kind:"single",value:i}:{kind:"none"}}function to(n,o){let e=_(n?.attributes?.target_temp_step);return Number.isFinite(e)&&e>0?e:o?.config?.unit_system?.temperature==="\xB0F"?1:.5}function oo(n,o){let[e,t=""]=n.toFixed(o).split(".");return{int:e,dec:t}}function We(n,o){return o.includes(n)?[{type:"setpoint_down"},{type:"setpoint_up"}]:[]}function io(n,o,e){let t=n.modes?.[o];return Array.isArray(t)?t:We(o,e)}function no(n){let o=n?.attributes?.hvac_modes;if(!Array.isArray(o)||!o.length)return[..._e];let e=_e.filter(r=>o.includes(r)),t=o.filter(r=>!_e.includes(r));return[...e.includes("off")?e:["off",...e],...t]}var{I:Ui}=Pt;var jo={},ro=(n,o=jo)=>n._$AH=o;var Ke=Le(class extends Q{constructor(){super(...arguments),this.key=h}render(n,o){return this.key=n,o}update(n,[o,e]){return o!==this.key&&(ro(n),this.key=o),e}});var ye=class extends x{constructor(){super(),this.label="",this.value="#000000",this.overridden=!1,this.resetLabel="Restore default",this.alphaLabel="Opacity"}_emit(o){this.dispatchEvent(new CustomEvent("color-changed",{detail:{value:o}}))}_rgba(){return M(this.value)??{r:0,g:0,b:0,a:1}}_onPicker(o){let e=M(o.target.value);e&&this._emit(S({...e,a:this._rgba().a}))}_onAlpha(o){let e=Number(o.target.value)/100;Number.isFinite(e)&&this._emit(S({...this._rgba(),a:e}))}_onText(o){let e=o.target,t=e.value.trim();/^[0-9a-f]{3,8}$/i.test(t)&&(t=`#${t}`);let i=M(t);if(!i){e.value=this._display(),e.classList.add("bad"),window.setTimeout(()=>e.classList.remove("bad"),600);return}this._emit(S(i))}_display(){let o=M(this.value);return o?S(o):this.value??""}render(){let o=M(this.value),e=this._rgba(),t=S({...e,a:1}),i=Math.round(e.a*100);return m`
      <div class="cf">
        <span class="lbl">${this.label}</span>
        <div class="ctl">
          <label class="sw" style="--c:${o?S(e):this.value}">
            <input type="color" .value=${t} aria-label=${this.label} @input=${this._onPicker} />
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
            .value=${String(i)}
            style="--c:${S({...e,a:1})}"
            @input=${this._onAlpha}
          />
          <span class="pct">${i}%</span>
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
    `}};ye.properties={label:{type:String},value:{type:String},overridden:{type:Boolean},resetLabel:{type:String},alphaLabel:{type:String}},ye.styles=O`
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
  `;customElements.get("arco-climate-color-field")||customElements.define("arco-climate-color-field",ye);var Wo=O`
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
  `,B=class extends x{constructor(){super(),this._open=new Set}_toggle(o){let e=new Set(this._open);e.delete(o)||e.add(o),this._open=e}_icon(o,e,t,i=!1){return m`<button
      class="ib"
      type="button"
      title=${c(this.hass,e)}
      aria-label=${c(this.hass,e)}
      ?disabled=${i}
      @click=${t}
    >
      <ha-icon .icon=${o}></ha-icon>
    </button>`}_section(o,e,t,i,r){let s=this._open.has(o);return m`
      <ha-expansion-panel
        outlined
        .expanded=${s}
        @expanded-changed=${a=>{a.stopPropagation(),a.detail.expanded!==this._open.has(o)&&this._toggle(o)}}
      >
        ${r?m`<ha-icon slot="leading-icon" .icon=${r}></ha-icon>`:h}
        <div slot="header" class="shead" role="heading" aria-level="3">
          <span class="grow">${e}</span>
          ${i?m`<span class="badge">${i}</span>`:h}
        </div>
        <div class="sbody">${t()}</div>
      </ha-expansion-panel>
    `}};B.properties={hass:{attribute:!1},_open:{state:!0}},B.styles=Wo;var ao=["heat","cool","heat_cool","auto","dry","fan_only"],co=["background","disc","track","dot","target_dot","text","button","button_text"],Ko=[...co,"border",...ao],lo=["arc_angle","font_size","decimals","max_size","padding","glow_size","glow_opacity"],qo=[...lo,"decimals_position","target_modes","glow"],so={max_size:0,padding:0,glow:!0};async function Go(){if(!customElements.get("ha-form"))try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}}var Yo=n=>JSON.parse(JSON.stringify(n));function Jo(n){let o={};for(let[e,t]of Object.entries(n))t==null||t===""||(o[e]=t);if(o.type==="custom")delete o.step,delete o.target,o.entity?o.show_state===!0&&delete o.show_state:(delete o.attribute,delete o.unit,delete o.show_state);else{for(let e of["text","entity","attribute","unit","show_state","tap_action","hold_action"])delete o[e];o.target==="both"&&delete o.target}return o}var qe=class extends B{constructor(){super();this._styleLabel=e=>e.title??c(this.hass,`editor.style.${e.name??""}`);this._computeHelper=e=>e.name==="temperature_entity"?c(this.hass,"editor.sensor_help"):"";this._computeLabel=e=>e.title?e.title:c(this.hass,`editor.${e.name??""}`);this._open=new Set(["s:devices"]),this._addKey=0}connectedCallback(){super.connectedCallback(),Go()}setConfig(e){this._config={...e,entities:gt(e.entities)}}get _targetModes(){return this._config?.target_modes??[...be]}_emit(e){this._config=e,I(this,"config-changed",{config:e})}_remapOpen(e){let t=new Set;for(let i of this._open){let r=/^e:(\d+)(.*)$/.exec(i);if(!r)t.add(i);else{let s=e(Number(r[1]));s!==void 0&&t.add(`e:${s}${r[2]}`)}}this._open=t}_sensorSchema(){let e=this._config?.temperature_entity;return[{name:"temperature_entity",selector:{entity:{domain:["sensor","climate","weather","input_number","number"]}}},...e?[{name:"temperature_attribute",selector:{attribute:{entity_id:e}}}]:[]]}_applySensor(e,t){let i=this._config,r=typeof t.temperature_entity=="string"?t.temperature_entity:"";if(r!==(i.temperature_entity??""))r?e.temperature_entity=r:delete e.temperature_entity,delete e.temperature_attribute;else{let s=typeof t.temperature_attribute=="string"?t.temperature_attribute:"";s&&r?e.temperature_attribute=s:delete e.temperature_attribute}}_generalData(){let e=this._config;return{temperature_entity:e.temperature_entity??"",temperature_attribute:e.temperature_attribute??"",arc_angle:e.arc_angle??E.arc_angle,font_size:e.font_size??E.font_size,decimals:String(e.decimals??E.decimals),decimals_position:e.decimals_position??E.decimals_position,target_modes:e.target_modes??be,max_size:e.max_size??0,padding:e.padding??0,glow:e.glow??U.enabled,glow_size:e.glow_size??U.size,glow_opacity:e.glow_opacity??U.opacity}}_generalSchema(){let e=this.hass,t=(i,r)=>({value:i,label:r});return[{type:"expandable",name:"",icon:"mdi:looks",title:c(e,"editor.section.arc"),schema:[{name:"arc_angle",selector:{number:{min:180,max:320,step:5,mode:"slider"}}},{name:"target_modes",selector:{select:{multiple:!0,mode:"list",options:["heat","cool","heat_cool","auto","dry","fan_only"].map(i=>t(i,z(e,i)))}}}]},{type:"expandable",name:"",icon:"mdi:thermometer",title:c(e,"editor.section.number"),schema:[...this._sensorSchema(),{name:"font_size",selector:{number:{min:30,max:160,step:1,mode:"slider"}}},{type:"grid",name:"",schema:[{name:"decimals",selector:{select:{mode:"dropdown",options:[t("0","0"),t("1","1"),t("2","2")]}}},{name:"decimals_position",selector:{select:{mode:"dropdown",options:[t("top",c(e,"editor.top")),t("bottom",c(e,"editor.bottom"))]}}}]}]},{type:"expandable",name:"",icon:"mdi:open-in-new",title:c(e,"editor.section.size"),schema:[{name:"max_size",selector:{number:{min:0,max:1200,step:10,mode:"box",unit_of_measurement:"px"}}},{name:"padding",selector:{number:{min:0,max:40,step:1,mode:"slider",unit_of_measurement:"%"}}}]},{type:"expandable",name:"",icon:"mdi:blur",title:c(e,"editor.section.glow"),schema:[{name:"glow",selector:{boolean:{}}},{name:"glow_size",selector:{number:{min:0,max:150,step:1,mode:"slider"}}},{name:"glow_opacity",selector:{number:{min:0,max:100,step:1,mode:"slider",unit_of_measurement:"%"}}}]}]}_generalChanged(e){e.stopPropagation();let t=e.detail.value,i=this._generalData(),r={...this._config};this._applySensor(r,t);for(let s of qo){if(JSON.stringify(t[s])===JSON.stringify(i[s]))continue;let a=t[s];if(a==null||a===""||typeof a=="number"&&Number.isNaN(a)){delete r[s];continue}lo.includes(s)&&(a=Number(a)),s in so&&a===so[s]?delete r[s]:r[s]=a}this._emit(r)}_styleSchema(e){let t=(i,r,s)=>({name:i,selector:{number:{min:r,max:s,step:1,mode:"box"}}});return[{type:"grid",name:"",schema:[t("width",16,240),t("height",16,160)]},{type:"grid",name:"",schema:[t("font_size",6,80),t("icon_size",6,100)]},...e?[t("gap",0,80)]:[],{type:"grid",name:"",schema:[t("radius_top_left",0,100),t("radius_top_right",0,100),t("radius_bottom_left",0,100),t("radius_bottom_right",0,100)]}]}get _buttonBase(){return Fe(this._config??{})}_pillBase(e,t,i){return pt(this._buttonBase,{index:t,count:i,step:e.type!=="custom"})}_buttonsStyleChanged(e){e.stopPropagation();let t=this._config,i=ge(t,"button_",this._buttonBase,!0);this._emit(ht(t,"button_",e.detail.value,i,!0))}_colorEntry(e){let i={...Y,...pe}[e]??"#000000",r=this._config?.colors?.[e];return{value:r===void 0?i:lt(r)??w(r,i),overridden:r!==void 0&&!oe(r,i)}}_colorChanged(e,t){let i={...Y,...pe},r={...this._config?.colors??{}};t===void 0||oe(t,i[e])?delete r[e]:r[e]=t;let s={...this._config};Object.keys(r).length?s.colors=r:delete s.colors,this._emit(s)}_resetColors(){let e={...this._config};delete e.colors,this._emit(e)}_resetButtonsStyle(){this._emit(ft(this._config,"button_",!0))}_colorField(e,t){let{value:i,overridden:r}=this._colorEntry(e);return m`<arco-climate-color-field
      .label=${t}
      .value=${i}
      .overridden=${r}
      .resetLabel=${c(this.hass,"editor.restore_default")}
      .alphaLabel=${c(this.hass,"editor.opacity")}
      @color-changed=${s=>this._colorChanged(e,s.detail.value)}
      @color-reset=${()=>this._colorChanged(e,void 0)}
    ></arco-climate-color-field>`}_renderButtonsStyle(){let e=this.hass,t=this._config;return m`
      <div class="help">${c(e,"editor.style_help")}</div>
      <ha-form
        .hass=${e}
        .data=${ge(t,"button_",this._buttonBase,!0)}
        .schema=${this._styleSchema(!0)}
        .computeLabel=${this._styleLabel}
        @value-changed=${this._buttonsStyleChanged}
      ></ha-form>
      ${Ie(t,"button_",!1)?m`<div class="row">
            <button class="btn ghost" type="button" @click=${()=>this._resetButtonsStyle()}>
              <ha-icon icon="mdi:restore"></ha-icon>${c(e,"editor.restore_default")}
            </button>
          </div>`:h}
    `}_borderToggled(e){e.stopPropagation();let t={...this._config};e.detail.value.border?t.border=!0:delete t.border,this._emit(t)}_borderWidthChanged(e){e.stopPropagation();let t={...this._config},i=e.detail.value.border_width,r=typeof i=="number"?i:Number(i);i==null||i===""||!Number.isFinite(r)||r<=0||r===fe?delete t.border_width:t.border_width=r,this._emit(t)}_borderCustom(){return!!this._config?.border||this._config?.border_width!==void 0||this._colorEntry("border").overridden}_anyColor(){return Ko.some(e=>this._colorEntry(e).overridden)}_renderBorder(){let e=this.hass,t=this._config,i=(r,s,a)=>m`<ha-form
      .hass=${e}
      .data=${r}
      .schema=${s}
      .computeLabel=${this._computeLabel}
      @value-changed=${a}
    ></ha-form>`;return m`
      <div class="subtitle">${c(e,"editor.border_title")}</div>
      ${i({border:!!t?.border},[{name:"border",selector:{boolean:{}}}],r=>this._borderToggled(r))}
      <div class=${t?.border?"":"inactive"}>
        ${i({border_width:t?.border_width??fe},[{name:"border_width",selector:{number:{min:1,max:20,step:1,mode:"box",unit_of_measurement:"px"}}}],r=>this._borderWidthChanged(r))}
        ${this._colorField("border",c(e,"editor.color.border"))}
      </div>
    `}_renderColors(){let e=this.hass,t=this._anyColor();return m`
      <div class="help">${c(e,"editor.colors_help")}</div>
      ${this._renderBorder()}
      <div class="subtitle">${c(e,"editor.colors_components")}</div>
      ${co.map(i=>this._colorField(i,c(e,`editor.color.${i}`)))}
      <div class="subtitle">${c(e,"editor.colors_modes")}</div>
      ${ao.map(i=>this._colorField(i,z(e,i)))}
      ${t?m`<div class="row">
            <button class="btn ghost" type="button" @click=${()=>this._resetColors()}>
              <ha-icon icon="mdi:restore"></ha-icon>${c(e,"editor.restore_all_colors")}
            </button>
          </div>`:h}
    `}_addEntity(e){e.stopPropagation();let t=e.detail.value?.entity;if(!t)return;let i=this._config;this._emit({...i,entities:[...i.entities,{entity:t}]}),this._open=new Set(this._open).add(`e:${i.entities.length}`),this._addKey++}_entityChanged(e,t){t.stopPropagation();let i=t.detail.value?.entity,r=this._config;if(!i||i===r.entities[e].entity)return;let s=[...r.entities];s[e]={...s[e],entity:i},this._emit({...r,entities:s})}_move(e,t){let i=this._config,r=e+t;if(r<0||r>=i.entities.length)return;let s=[...i.entities];[s[e],s[r]]=[s[r],s[e]],this._remapOpen(a=>a===e?r:a===r?e:a),this._emit({...i,entities:s})}_removeEntity(e){let t=this._config,i=t.entities.filter((r,s)=>s!==e);this._remapOpen(r=>r===e?void 0:r>e?r-1:r),this._emit({...t,entities:i})}_setButtons(e,t,i){let r=this._config,s=r.entities[e],a=(s.modes??{})[t]??We(t,this._targetModes),d=i(Yo(a)),u={...s.modes??{}};d===void 0?delete u[t]:u[t]=d;let l=[...r.entities],p={...s,modes:u};Object.keys(u).length||delete p.modes,l[e]=p,this._emit({...r,entities:l})}_buttonChanged(e,t,i,r){r.stopPropagation(),this._setButtons(e,t,s=>{let a=s[i],d=this._buttonData(a),u={...r.detail.value};u.show_state===d.show_state&&(u.show_state=a.show_state),u.type!==a.type&&delete u.icon;let l=Jo(u);return s.map((p,f)=>f===i?l:p)})}_closePillPanels(e,t){let i=`e:${e}:m:${t}:p:`;this._open=new Set([...this._open].filter(r=>!r.startsWith(i)))}_moveButton(e,t,i,r){this._closePillPanels(e,t),this._setButtons(e,t,s=>{let a=i+r;return a<0||a>=s.length||([s[i],s[a]]=[s[a],s[i]]),s})}_buttonData(e){return e.type==="custom"?{...e,show_state:e.show_state??!!e.entity}:{...e,target:e.target??"both"}}_buttonSchema(e,t){let i=this.hass,r=(a,d)=>({value:a,label:d}),s={name:"type",required:!0,selector:{select:{mode:"dropdown",options:["setpoint_down","setpoint_up","custom"].map(a=>r(a,c(i,`editor.type.${a}`)))}}};return e.type==="custom"?[s,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}}},{name:"text",selector:{text:{}}}]},{name:"entity",selector:{entity:{}}},...e.entity?[{type:"grid",name:"",schema:[{name:"attribute",selector:{attribute:{entity_id:e.entity}}},{name:"unit",selector:{text:{}}}]},{name:"show_state",selector:{boolean:{}}}]:[],{name:"tap_action",selector:{ui_action:{default_action:e.entity?"more-info":"none"}}},{name:"hold_action",selector:{ui_action:{default_action:"none"}}}]:[s,{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{placeholder:e.type==="setpoint_up"?"mdi:plus":"mdi:minus"}}},{name:"step",selector:{number:{min:.1,max:5,step:.1,mode:"box"}}}]},...t==="heat_cool"||t==="auto"?[{name:"target",selector:{select:{mode:"dropdown",options:["both","low","high"].map(a=>r(a,c(i,`editor.target.${a}`)))}}}]:[]]}render(){if(!this._config)return m``;let e=this.hass,t=this._config.entities,i=t.map(r=>r.entity);return m`
      <div class="editor">
        ${this._section("s:devices",c(e,"editor.section.devices"),()=>m`
            <div class="help">${c(e,"editor.entities_help")}</div>

            ${t.length?t.map((r,s)=>this._renderEntity(r,s,t.length)):m`<div class="help empty">${c(e,"editor.no_entities")}</div>`}

            ${Ke(this._addKey,m`<ha-form
                .hass=${e}
                .data=${{}}
                .schema=${[{name:"entity",selector:{entity:{domain:"climate",exclude_entities:i}}}]}
                .computeLabel=${()=>c(e,"editor.add_entity")}
                @value-changed=${this._addEntity}
              ></ha-form>`)}
          `,void 0,"mdi:thermostat")}

        <ha-form
          class="general"
          .hass=${e}
          .data=${this._generalData()}
          .schema=${this._generalSchema()}
          .computeLabel=${this._computeLabel}
          .computeHelper=${this._computeHelper}
          @value-changed=${this._generalChanged}
        ></ha-form>

        ${this._section("s:buttons",c(e,"editor.section.buttons"),()=>this._renderButtonsStyle(),Ie(this._config,"button_",!1)?c(e,"editor.customized"):void 0,"mdi:button-pointer")}
        ${this._section("s:colors",c(e,"editor.section.colors"),()=>this._renderColors(),this._anyColor()||this._borderCustom()?c(e,"editor.customized"):void 0,"mdi:palette")}
      </div>
    `}_renderEntity(e,t,i){let r=`e:${t}`,s=this._open.has(r),a=this.hass?.states[e.entity];return m`
      <div class="ecard">
        <div class="ehead">
          <span class="prio" title=${c(this.hass,"editor.priority")}>${t+1}</span>
          <ha-form
            class="grow"
            .hass=${this.hass}
            .data=${{entity:e.entity}}
            .schema=${[{name:"entity",selector:{entity:{domain:"climate"}}}]}
            .computeLabel=${this._computeLabel}
            @value-changed=${d=>this._entityChanged(t,d)}
          ></ha-form>
          ${this._icon("mdi:arrow-up","editor.move_up",()=>this._move(t,-1),t===0)}
          ${this._icon("mdi:arrow-down","editor.move_down",()=>this._move(t,1),t===i-1)}
          ${this._icon(s?"mdi:chevron-up":"mdi:chevron-down","editor.expand",()=>this._toggle(r))}
          ${this._icon("mdi:delete-outline","editor.remove",()=>this._removeEntity(t))}
        </div>
        ${s?m`<div class="modes">
              <div class="help">${c(this.hass,"editor.modes_title")}</div>
              ${no(a).map(d=>this._renderMode(e,t,d))}
            </div>`:h}
      </div>
    `}_scaleData(e,t){let i=e.scale?.[t],r=this._config;return{min:i?.min??r.min??E.min,max:i?.max??r.max??E.max}}_scaleChanged(e,t,i){i.stopPropagation();let r=this._config,s=r.entities[e],a=this._scaleData(s,t),d={...s.scale??{}},u={...d[t]??{}};for(let f of["min","max"]){let g=i.detail.value[f];if(g===a[f])continue;let y=typeof g=="number"?g:Number(g);g==null||g===""||!Number.isFinite(y)?delete u[f]:u[f]=y}Object.keys(u).length?d[t]=u:delete d[t];let l={...s,scale:d};Object.keys(d).length||delete l.scale;let p=[...r.entities];p[e]=l,this._emit({...r,entities:p})}_resetScale(e,t){let i=this._config,r=i.entities[e],s={...r.scale??{}};delete s[t];let a={...r,scale:s};Object.keys(s).length||delete a.scale;let d=[...i.entities];d[e]=a,this._emit({...i,entities:d})}_renderScale(e,t,i){let r=this.hass,s=e.scale?.[i];return m`
      <div class="subtitle">${c(r,"editor.mode_scale")}</div>
      <div class="help">${c(r,"editor.mode_scale_help")}</div>
      <ha-form
        .hass=${r}
        .data=${this._scaleData(e,i)}
        .schema=${[{type:"grid",name:"",schema:[{name:"min",selector:{number:{mode:"box",step:.5}}},{name:"max",selector:{number:{mode:"box",step:.5}}}]}]}
        .computeLabel=${this._computeLabel}
        @value-changed=${a=>this._scaleChanged(t,i,a)}
      ></ha-form>
      ${s?m`<div class="row">
            <button class="btn ghost" type="button" @click=${()=>this._resetScale(t,i)}>
              <ha-icon icon="mdi:restore"></ha-icon>${c(r,"editor.scale_use_global")}
            </button>
          </div>`:h}
    `}_renderMode(e,t,i){let r=this.hass,s=`e:${t}:m:${i}`,a=this._open.has(s),d=e.modes?.[i],u=w(this._config?.colors?.[i],Y[i]??"#888"),l=d===void 0?We(i,this._targetModes).length?c(r,"editor.buttons_default"):c(r,"editor.buttons_none"):d.length?c(r,"editor.buttons_count",{n:d.length}):c(r,"editor.buttons_none");return m`
      <div class="mode">
        <button class="mhead" type="button" @click=${()=>this._toggle(s)} aria-expanded=${a}>
          <span class="cdot" style="background:${u}"></span>
          <span class="mname">${z(r,i)}</span>
          <span class="msum">${l}</span>
          <ha-icon .icon=${a?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
        </button>
        ${a?m`<div class="mbody">
              ${this._renderScale(e,t,i)}
              ${d===void 0?m`<button class="btn" type="button" @click=${()=>this._setButtons(t,i,p=>p)}>
                    ${c(r,"editor.customize")}
                  </button>`:m`
                    ${d.map((p,f)=>this._renderButtonEditor(t,i,p,f,d.length))}
                    <div class="row">
                      <button
                        class="btn"
                        type="button"
                        @click=${()=>this._setButtons(t,i,p=>[...p,{type:"custom",icon:"mdi:gesture-tap"}])}
                      >
                        <ha-icon icon="mdi:plus"></ha-icon>${c(r,"editor.add_button")}
                      </button>
                      <button class="btn ghost" type="button" @click=${()=>this._setButtons(t,i,()=>{})}>
                        ${c(r,"editor.reset_default")}
                      </button>
                    </div>
                  `}
            </div>`:h}
      </div>
    `}_renderButtonEditor(e,t,i,r,s){return m`
      <div class="brow">
        <div class="bhead">
          <span class="grow">${c(this.hass,"editor.pill",{n:r+1})}</span>
          ${this._icon("mdi:arrow-up","editor.move_up",()=>this._moveButton(e,t,r,-1),r===0)}
          ${this._icon("mdi:arrow-down","editor.move_down",()=>this._moveButton(e,t,r,1),r===s-1)}
          ${this._icon("mdi:delete-outline","editor.remove",()=>{this._closePillPanels(e,t),this._setButtons(e,t,a=>a.filter((d,u)=>u!==r))})}
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${this._buttonData(i)}
          .schema=${this._buttonSchema(i,t)}
          .computeLabel=${this._computeLabel}
          @value-changed=${a=>this._buttonChanged(e,t,r,a)}
        ></ha-form>
        ${this._renderPillStyle(e,t,i,r,s)}
      </div>
    `}_pillStyleChanged(e,t,i,r){r.stopPropagation(),this._setButtons(e,t,s=>{let a=s[i],d=ge(a,"",this._pillBase(s[i],i,s.length),!1),u=ht(a,"",r.detail.value,d,!1);return s.map((l,p)=>p===i?u:l)})}_pillColorChanged(e,t,i,r,s){this._setButtons(e,t,a=>a.map((d,u)=>{if(u!==i)return d;let l={...d};return s===void 0?delete l[r]:l[r]=s,l}))}_resetPillStyle(e,t,i){this._setButtons(e,t,r=>r.map((s,a)=>a===i?ft(s,"",!1,!0):s))}_renderPillStyle(e,t,i,r,s){let a=this.hass,d=i,u=Ie(d,"",!0),l=(p,f,g)=>{let y=this._colorEntry(g).value,b=d[p];return m`<arco-climate-color-field
        .label=${c(a,f)}
        .value=${b===void 0?y:lt(b)??w(b,y)}
        .overridden=${b!==void 0}
        .resetLabel=${c(a,"editor.inherit")}
        .alphaLabel=${c(a,"editor.opacity")}
        @color-changed=${$=>this._pillColorChanged(e,t,r,p,$.detail.value)}
        @color-reset=${()=>this._pillColorChanged(e,t,r,p,void 0)}
      ></arco-climate-color-field>`};return this._section(`e:${e}:m:${t}:p:${r}`,c(a,"editor.pill_style"),()=>m`
        <div class="help">${c(a,"editor.pill_style_help")}</div>
        <ha-form
          .hass=${a}
          .data=${ge(d,"",this._pillBase(i,r,s),!1)}
          .schema=${this._styleSchema(!1)}
          .computeLabel=${this._styleLabel}
          @value-changed=${p=>this._pillStyleChanged(e,t,r,p)}
        ></ha-form>
        ${l("background","editor.color.button","button")}
        ${l("color","editor.color.button_text","button_text")}
        ${u?m`<div class="row">
              <button class="btn ghost" type="button" @click=${()=>this._resetPillStyle(e,t,r)}>
                <ha-icon icon="mdi:restore"></ha-icon>${c(a,"editor.inherit_all")}
              </button>
            </div>`:h}
      `,u?c(a,"editor.customized"):void 0)}};qe.properties={...B.properties,_config:{state:!0},_addKey:{state:!0}};customElements.get("arco-climate-editor")||customElements.define("arco-climate-editor",qe);var ve=["off","cool","heat","heat_cool","auto","dry","fan_only"],Ge=["off","cool","heat","dry","fan_only"],Ye={off:"mdi:power",cool:"mdi:snowflake",heat:"mdi:heat-wave",heat_cool:"mdi:sun-snowflake-variant",auto:"mdi:thermostat-auto",dry:"mdi:water-percent",fan_only:"mdi:fan"},v={button_height:36,button_gap:8,bar_padding:8,icon_size:24,menu_font_size:14,border_width:1},Zo=5;var ne={background:"#00000000",bar:"#24252E",icon:"#E5E4F0",icon_active:"#E5E4F0",menu:"#121318",menu_text:"#E5E4F0",menu_icon:"#E5E4F0",menu_selected:"#EDCFFF",menu_selected_text:"#5A446B",border:"#242529",...Y,off:"#121318"},J=n=>{let o=typeof n=="number"?n:typeof n=="string"&&n.trim()!==""?Number(n):NaN;return Number.isFinite(o)&&o>0?o:void 0},uo=n=>!!n&&typeof n=="object"&&typeof n.action=="string";function bt(n){if(n==null)return[];if(!Array.isArray(n))throw new Error('"entities" must be a list');let o=[];for(let e of n)typeof e=="string"&&e?o.push({entity:e}):e&&typeof e=="object"&&typeof e.entity=="string"&&e.entity&&o.push({...e});return o}function mo(n){if(!n||typeof n!="object")throw new Error("Invalid configuration");let o=new Set(ve),e=Array.isArray(n.modes)?n.modes.filter((r,s,a)=>o.has(r)&&a.indexOf(r)===s):[],t={};for(let[r,s]of Object.entries(n.buttons??{}))!o.has(r)||!s||typeof s!="object"||(t[r]={...typeof s.icon=="string"&&s.icon?{icon:s.icon}:{},...uo(s.tap_action)?{tap_action:s.tap_action}:{},...uo(s.hold_action)?{hold_action:s.hold_action}:{}});let i={};for(let[r,s]of Object.entries(ne))i[r]=w(n.colors?.[r],s);return{type:n.type,entities:bt(n.entities),modes:e.length?e:[...Ge],buttons:t,button_width:J(n.button_width),button_height:J(n.button_height)??v.button_height,button_gap:J(n.button_gap)??v.button_gap,bar_padding:J(n.bar_padding)??v.bar_padding,icon_size:J(n.icon_size)??v.icon_size,menu_font_size:J(n.menu_font_size)??v.menu_font_size,border:n.border===!0,border_width:J(n.border_width)??v.border_width,colors:i}}function po(n){return n.bar_padding+(n.border?n.border_width:0)}function ho(n,o,e){let t=Math.max(n,Zo);return{subtract:2*o+(t-1)*e,divide:t}}function fo(n,o,e,t=0,i=8){let s=(n.left+n.right)/2-o.width/2;s=Math.min(s,e.width-i-o.width),s=Math.max(s,i);let a=n.bottom+t,d=a+o.height+i<=e.height,u=n.top-t-o.height,l=!d&&u>=i;return{left:s,top:l?u:a,above:l}}var Xo=["unavailable","unknown"];function Qo(n,o){let e=!!o&&!Xo.includes(o.state),t=o?.attributes?.hvac_modes,i=o?.attributes?.friendly_name;return{config:n,id:n.entity,name:n.name||typeof i=="string"&&i||n.entity,state:o?.state??"unavailable",available:e,on:e&&o.state!=="off",modes:e&&Array.isArray(t)?t.filter(r=>typeof r=="string"):[]}}function yt(n,o){return n.entities.map(e=>Qo(e,o?.states[e.entity]))}function ei(n,o,e){return e!=="off"&&n.some(t=>t.on&&t.id!==o.id)}function go(n){return n.filter(o=>o.on&&o.modes.includes("off")).map(o=>o.id)}function ti(n,o,e){let t=o.filter(s=>s.modes.includes(e)).map(s=>({device:s,selected:s.state===e,disabled:ei(o,s,e)})),i=t.length===0?"none":e==="off"?"all":t.length===1?"direct":"menu",r;if(e==="off"){let s=o.filter(a=>a.available);r=s.length>0&&s.every(a=>!a.on)}else r=t.some(s=>s.selected);return{mode:e,icon:n.buttons[e]?.icon??Ye[e]??"mdi:thermostat",active:r,items:t,kind:i,disabled:t.length===0||t.every(s=>s.disabled)}}function _o(n,o){let e=yt(n,o);return n.modes.map(t=>ti(n,e,t))}function bo(n){return[...new Set(n.entities.map(o=>o.entity))]}var yo=["button_width","button_height","button_gap","bar_padding","icon_size","menu_font_size"],oi=["background","bar","icon","icon_active"],ii=["menu","menu_text","menu_icon","menu_selected","menu_selected_text"];function vo(n){let o={};for(let[e,t]of Object.entries(n))t==null||t===""||(o[e]=t);return o}var Je=class extends B{constructor(){super();this._label=e=>e.title?e.title:c(this.hass,`editor.m.${e.name??""}`);this._helperFor=e=>t=>t.name==="tap_action"?c(this.hass,e==="button"?"editor.m.tap_button_help":"editor.m.tap_item_help"):t.name==="button_width"?c(this.hass,"editor.m.button_width_help"):"";this._open=new Set(["s:devices"]),this._addKey=0}setConfig(e){this._config={...e,entities:bt(e.entities)}}_emit(e){this._config=e,I(this,"config-changed",{config:e})}get _modes(){return this._config?.modes?.length?this._config.modes:[...Ge]}_addEntity(e){e.stopPropagation();let t=e.detail.value?.entity;if(!t)return;let i=this._config;this._emit({...i,entities:[...i.entities,{entity:t}]}),this._open=new Set(this._open).add(`e:${i.entities.length}`),this._addKey++}_setEntities(e){this._emit({...this._config,entities:e})}_closeDevicePanels(){this._open=new Set([...this._open].filter(e=>!e.startsWith("e:")))}_move(e,t){let i=[...this._config.entities],r=e+t;r<0||r>=i.length||([i[e],i[r]]=[i[r],i[e]],this._closeDevicePanels(),this._setEntities(i))}_remove(e){this._closeDevicePanels(),this._setEntities(this._config.entities.filter((t,i)=>i!==e))}_entityChanged(e,t){t.stopPropagation();let i=t.detail.value?.entity,r=[...this._config.entities];!i||i===r[e].entity||(r[e]={...r[e],entity:i},this._setEntities(r))}_deviceChanged(e,t){t.stopPropagation();let i=[...this._config.entities];i[e]=vo({...t.detail.value,entity:t.detail.value.entity||i[e].entity}),this._setEntities(i)}_renderDevice(e,t,i){let r=this.hass,s=`e:${t}`,a=this._open.has(s);return m`
      <div class="ecard">
        <div class="ehead">
          <span class="prio" title=${c(r,"editor.priority")}>${t+1}</span>
          <ha-form
            class="grow"
            .hass=${r}
            .data=${{entity:e.entity}}
            .schema=${[{name:"entity",selector:{entity:{domain:"climate"}}}]}
            .computeLabel=${this._label}
            @value-changed=${d=>this._entityChanged(t,d)}
          ></ha-form>
          ${this._icon("mdi:arrow-up","editor.move_up",()=>this._move(t,-1),t===0)}
          ${this._icon("mdi:arrow-down","editor.move_down",()=>this._move(t,1),t===i-1)}
          ${this._icon(a?"mdi:chevron-up":"mdi:chevron-down","editor.expand",()=>this._toggle(s))}
          ${this._icon("mdi:delete-outline","editor.remove",()=>this._remove(t))}
        </div>
        ${a?m`<div class="modes">
              <div class="help">${c(r,"editor.m.device_help")}</div>
              ${this._form(e,[{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"tap_action",selector:{ui_action:{default_action:"none"}}},{name:"hold_action",selector:{ui_action:{default_action:"none"}}}],d=>this._deviceChanged(t,d),"item")}
            </div>`:h}
      </div>
    `}_form(e,t,i,r="button"){return m`<ha-form
      .hass=${this.hass}
      .data=${e}
      .schema=${t}
      .computeLabel=${this._label}
      .computeHelper=${this._helperFor(r)}
      @value-changed=${i}
    ></ha-form>`}_modesChanged(e){e.stopPropagation();let t=e.detail.value.modes??[],i=ve.filter(s=>t.includes(s)),r={...this._config};i.length===0||i.join()===Ge.join()?delete r.modes:r.modes=i,this._emit(r)}_buttonChanged(e,t){t.stopPropagation();let i={...this._config},r={...i.buttons??{}},s=vo(t.detail.value);Object.keys(s).length?r[e]=s:delete r[e],Object.keys(r).length?i.buttons=r:delete i.buttons,this._emit(i)}_resetButton(e){let t={...this._config},i={...t.buttons??{}};delete i[e],Object.keys(i).length?t.buttons=i:delete t.buttons,this._emit(t)}_renderModes(){let e=this.hass,t=i=>({value:i,label:z(e,i)});return m`
      <div class="help">${c(e,"editor.m.modes_help")}</div>
      <ha-form
        .hass=${e}
        .data=${{modes:this._modes}}
        .schema=${[{name:"modes",selector:{select:{multiple:!0,mode:"list",options:ve.map(t)}}}]}
        .computeLabel=${this._label}
        @value-changed=${i=>this._modesChanged(i)}
      ></ha-form>
      <div class="subtitle">${c(e,"editor.m.buttons_title")}</div>
      ${this._modes.map(i=>this._renderMode(i))}
    `}_renderMode(e){let t=this.hass,i=`m:${e}`,r=this._open.has(i),s=this._config?.buttons?.[e]??{},a=Object.keys(s).length>0,d=w(this._config?.colors?.[e],ne[e]);return m`
      <div class="mode">
        <button class="mhead" type="button" aria-expanded=${r} @click=${()=>this._toggle(i)}>
          <span class="cdot" style="background:${d}"></span>
          <ha-icon .icon=${s.icon??Ye[e]}></ha-icon>
          <span class="mname">${z(t,e)}</span>
          <span class="msum">${a?c(t,"editor.customized"):""}</span>
          <ha-icon .icon=${r?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
        </button>
        ${r?m`<div class="mbody">
              ${this._form(s,[{name:"icon",selector:{icon:{placeholder:Ye[e]}}},{name:"tap_action",selector:{ui_action:{default_action:"none"}}},{name:"hold_action",selector:{ui_action:{default_action:"none"}}}],u=>this._buttonChanged(e,u),"button")}
              ${a?m`<div class="row">
                    <button class="btn ghost" type="button" @click=${()=>this._resetButton(e)}>
                      <ha-icon icon="mdi:restore"></ha-icon>${c(t,"editor.restore_default")}
                    </button>
                  </div>`:h}
            </div>`:h}
      </div>
    `}_sizesData(){let e=this._config??{};return{button_width:e.button_width,button_height:e.button_height??v.button_height,button_gap:e.button_gap??v.button_gap,bar_padding:e.bar_padding??v.bar_padding,icon_size:e.icon_size??v.icon_size,menu_font_size:e.menu_font_size??v.menu_font_size}}_sizesChanged(e){e.stopPropagation();let t={...this._config};for(let i of yo){let r=e.detail.value[i],s=typeof r=="number"?r:Number(r),a=v[i];r==null||r===""||!Number.isFinite(s)||s<=0||s===a?delete t[i]:t[i]=s}this._emit(t)}_renderSizes(){let e=(t,i,r)=>({name:t,selector:{number:{min:i,max:r,step:1,mode:"box",unit_of_measurement:"px"}}});return m`
      <div class="help">${c(this.hass,"editor.m.sizes_help")}</div>
      ${this._form(this._sizesData(),[{type:"grid",name:"",schema:[e("button_width",16,400),e("button_height",16,160)]},{type:"grid",name:"",schema:[e("button_gap",0,60),e("bar_padding",0,60)]},{type:"grid",name:"",schema:[e("icon_size",8,80),e("menu_font_size",8,40)]}],t=>this._sizesChanged(t))}
    `}_colorEntry(e){let t=ne[e]??"#000000",i=this._config?.colors?.[e];return{value:w(i,t),overridden:i!==void 0&&!oe(i,t)}}_colorChanged(e,t){let i={...this._config?.colors??{}};t===void 0||oe(t,ne[e])?delete i[e]:i[e]=t;let r={...this._config};Object.keys(i).length?r.colors=i:delete r.colors,this._emit(r)}_colorField(e,t){let{value:i,overridden:r}=this._colorEntry(e);return m`<arco-climate-color-field
      .label=${t}
      .value=${i}
      .overridden=${r}
      .resetLabel=${c(this.hass,"editor.restore_default")}
      .alphaLabel=${c(this.hass,"editor.opacity")}
      @color-changed=${s=>this._colorChanged(e,s.detail.value)}
      @color-reset=${()=>this._colorChanged(e,void 0)}
    ></arco-climate-color-field>`}_borderToggled(e){e.stopPropagation();let t={...this._config};e.detail.value.border?t.border=!0:delete t.border,this._emit(t)}_borderWidthChanged(e){e.stopPropagation();let t={...this._config},i=e.detail.value.border_width,r=typeof i=="number"?i:Number(i);i==null||i===""||!Number.isFinite(r)||r<=0||r===v.border_width?delete t.border_width:t.border_width=r,this._emit(t)}_renderBorder(){let e=this.hass,t=this._config;return m`
      <div class="subtitle">${c(e,"editor.m.border_title")}</div>
      ${this._form({border:!!t?.border},[{name:"border",selector:{boolean:{}}}],i=>this._borderToggled(i))}
      <div class=${t?.border?"":"inactive"}>
        ${this._form({border_width:t?.border_width??v.border_width},[{name:"border_width",selector:{number:{min:1,max:20,step:1,mode:"box",unit_of_measurement:"px"}}}],i=>this._borderWidthChanged(i))}
        ${this._colorField("border",c(e,"editor.m.color.border"))}
      </div>
    `}_borderCustom(){return!!this._config?.border||this._config?.border_width!==void 0}_anyColor(){return Object.keys(ne).some(e=>this._colorEntry(e).overridden)}_renderColors(){let e=this.hass;return m`
      <div class="help">${c(e,"editor.colors_help")}</div>
      ${this._renderBorder()}
      <div class="subtitle">${c(e,"editor.m.colors_bar")}</div>
      ${oi.map(t=>this._colorField(t,c(e,`editor.m.color.${t}`)))}
      <div class="subtitle">${c(e,"editor.m.colors_menu")}</div>
      ${ii.map(t=>this._colorField(t,c(e,`editor.m.color.${t}`)))}
      <div class="subtitle">${c(e,"editor.m.colors_modes")}</div>
      ${ve.map(t=>this._colorField(t,z(e,t)))}
      ${this._anyColor()?m`<div class="row">
            <button class="btn ghost" type="button" @click=${()=>this._resetColors()}>
              <ha-icon icon="mdi:restore"></ha-icon>${c(e,"editor.restore_all_colors")}
            </button>
          </div>`:h}
    `}_resetColors(){let e={...this._config};delete e.colors,this._emit(e)}render(){if(!this._config||!this.hass)return m``;let e=this.hass,t=this._config.entities,i=t.map(a=>a.entity),r=yo.some(a=>this._config[a]!==void 0),s=!!this._config.modes||Object.keys(this._config.buttons??{}).length>0;return m`
      <div class="editor">
        ${this._section("s:devices",c(e,"editor.section.devices"),()=>m`
            <div class="help">${c(e,"editor.m.entities_help")}</div>
            ${t.length?t.map((a,d)=>this._renderDevice(a,d,t.length)):m`<div class="help empty">${c(e,"editor.no_entities")}</div>`}
            ${Ke(this._addKey,m`<ha-form
                .hass=${e}
                .data=${{}}
                .schema=${[{name:"entity",selector:{entity:{domain:"climate",exclude_entities:i}}}]}
                .computeLabel=${()=>c(e,"editor.add_entity")}
                @value-changed=${a=>this._addEntity(a)}
              ></ha-form>`)}
          `,void 0,"mdi:thermostat")}
        ${this._section("s:modes",c(e,"editor.m.section.modes"),()=>this._renderModes(),s?c(e,"editor.customized"):void 0,"mdi:gesture-tap-button")}
        ${this._section("s:sizes",c(e,"editor.m.section.sizes"),()=>this._renderSizes(),r?c(e,"editor.customized"):void 0,"mdi:open-in-new")}
        ${this._section("s:colors",c(e,"editor.section.colors"),()=>this._renderColors(),this._anyColor()||this._borderCustom()?c(e,"editor.customized"):void 0,"mdi:palette")}
      </div>
    `}};Je.properties={...B.properties,_config:{state:!0},_addKey:{state:!0}};customElements.get("arco-climate-modes-editor")||customElements.define("arco-climate-modes-editor",Je);var $e=class extends x{constructor(){super(...arguments);this._watched=[];this._closeMenu=()=>{window.removeEventListener("pointerdown",this._outside,!0),window.removeEventListener("keydown",this._onKey,!0),window.removeEventListener("scroll",this._onScroll,!0),window.removeEventListener("resize",this._closeMenu),this._anchor=void 0,this._menuMode!==void 0&&(this._menuMode=void 0)};this._outside=e=>{let t=e.composedPath(),i=this.renderRoot.querySelector(".menu");i&&t.includes(i)||this._anchor&&t.includes(this._anchor)||this._closeMenu()};this._onKey=e=>{e.key==="Escape"&&this._closeMenu()};this._onScroll=e=>{let t=this.renderRoot.querySelector(".menu");t&&e.composedPath().includes(t)||this._closeMenu()}}static getConfigElement(){return document.createElement("arco-climate-modes-editor")}static getStubConfig(e){return{type:"custom:arco-climate-modes",entities:Object.keys(e?.states??{}).filter(i=>i.startsWith("climate.")).slice(0,3).map(i=>({entity:i}))}}setConfig(e){this._config=mo(e),this._watched=bo(this._config),this._closeMenu()}getCardSize(){return 1}getGridOptions(){return{columns:12,rows:"auto",min_columns:3}}disconnectedCallback(){super.disconnectedCallback(),this._closeMenu()}shouldUpdate(e){if(!this._config)return!1;if(e.has("_config")||e.has("_menuMode"))return!0;let t=e.get("hass");return!t||!this.hass||t.language!==this.hass.language?!0:this._watched.some(i=>t.states[i]!==this.hass.states[i])}updated(){this._menuMode&&this._showMenu()}_setMode(e,t){this.hass?.callService("climate","set_hvac_mode",{entity_id:e,hvac_mode:t})}_onButton(e,t){let i=this._config.buttons[e.mode]?.tap_action;if(i){this._closeMenu(),G(this,this.hass,i,e.items[0]?.device.id);return}if(e.kind==="all"){this._closeMenu();let r=go(yt(this._config,this.hass));r.length&&this._setMode(r,"off")}else e.kind==="menu"?this._menuMode===e.mode?this._closeMenu():this._openMenu(e.mode,t):e.kind==="direct"&&!e.disabled&&(this._closeMenu(),this._setMode(e.items[0].device.id,e.mode))}_onItem(e,t){let i=t.device.config.tap_action;t.disabled&&!i||(this._closeMenu(),i?G(this,this.hass,i,t.device.id):this._setMode(t.device.id,e.mode))}_press(e,t,i,r){return{click:s=>{ue(s.currentTarget)||e()},down:s=>Pe(s.currentTarget,t?()=>{r?.(),G(this,this.hass,t,i)}:void 0),up:s=>ee(s.currentTarget),menu:s=>{t&&s.preventDefault()}}}_openMenu(e,t){this._anchor=t,this._menuMode=e,window.addEventListener("pointerdown",this._outside,!0),window.addEventListener("keydown",this._onKey,!0),window.addEventListener("scroll",this._onScroll,!0),window.addEventListener("resize",this._closeMenu)}_showMenu(){let e=this.renderRoot.querySelector(".menu");if(!e||!this._anchor)return;try{e.matches(":popover-open")||e.showPopover?.()}catch{}let t=e.getBoundingClientRect(),i=fo(this._anchor.getBoundingClientRect(),{width:t.width,height:t.height},{width:window.innerWidth,height:window.innerHeight});e.style.left=`${i.left}px`,e.style.top=`${i.top}px`}render(){let e=this._config,t=_o(e,this.hass),i=ho(t.length,po(e),e.button_gap),r=e.colors,s={"--acm-bg":r.background,"--acm-bar":r.bar,"--acm-icon":r.icon,"--acm-icon-active":r.icon_active,"--acm-menu":r.menu,"--acm-menu-text":r.menu_text,"--acm-menu-icon":r.menu_icon,"--acm-menu-sel":r.menu_selected,"--acm-menu-sel-text":r.menu_selected_text,"--acm-w":e.button_width?`${e.button_width}px`:`calc((100cqw - ${i.subtract}px) / ${i.divide})`,"--acm-h":`${e.button_height}px`,"--acm-gap":`${e.button_gap}px`,"--acm-pad":`${e.bar_padding}px`,"--acm-border":r.border,"--acm-border-w":`${e.border?e.border_width:0}px`,"--acm-icon-size":`${e.icon_size}px`,"--acm-menu-fs":`${e.menu_font_size}px`},a=t.find(d=>d.mode===this._menuMode&&d.kind==="menu");return m`
      <ha-card style=${H(s)}>
        <div class="wrap">
          <div class="bar" role="toolbar">${t.map(d=>this._renderButton(d))}</div>
        </div>
        ${a?this._renderMenu(a):h}
      </ha-card>
    `}_renderButton(e){let t=this._config,i=t.buttons[e.mode],r=e.disabled&&!i?.tap_action,s=this._modeName(e.mode),a=this._press(()=>{},i?.hold_action,e.items[0]?.device.id);return m`<button
      class="btn ${e.active?"active":""} ${r?"dim":""}"
      type="button"
      style=${e.active?`background:${t.colors[e.mode]}`:""}
      aria-label=${s}
      title=${s}
      aria-pressed=${e.active?"true":"false"}
      aria-disabled=${r?"true":"false"}
      aria-haspopup=${e.kind==="menu"?"menu":"false"}
      aria-expanded=${e.kind==="menu"?String(this._menuMode===e.mode):h}
      @click=${d=>{ue(d.currentTarget)||this._onButton(e,d.currentTarget)}}
      @pointerdown=${a.down}
      @pointerup=${a.up}
      @pointercancel=${a.up}
      @pointerleave=${a.up}
      @contextmenu=${a.menu}
    >
      <ha-icon .icon=${e.icon}></ha-icon>
    </button>`}_renderMenu(e){return m`<div class="menu" popover="manual" role="menu" aria-label=${this._modeName(e.mode)}>
      ${e.items.map(t=>{let i=t.device,r=this._press(()=>this._onItem(e,t),i.config.hold_action,i.id,()=>this._closeMenu()),s=t.disabled&&!i.config.tap_action;return m`<button
          class="item ${t.selected?"selected":""} ${s?"dim":""}"
          type="button"
          role="menuitem"
          aria-disabled=${s?"true":"false"}
          @click=${r.click}
          @pointerdown=${r.down}
          @pointerup=${r.up}
          @pointercancel=${r.up}
          @pointerleave=${r.up}
          @contextmenu=${r.menu}
        >
          ${i.config.icon?m`<ha-icon .icon=${i.config.icon}></ha-icon>`:h}
          <span class="name">${i.name}</span>
        </button>`})}
    </div>`}_modeName(e){return z(this.hass,e)}};$e.properties={hass:{attribute:!1},_config:{state:!0},_menuMode:{state:!0}},$e.styles=O`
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
  `;customElements.get("arco-climate-modes")||customElements.define("arco-climate-modes",$e);var Ze=window;Ze.customCards=Ze.customCards||[];Ze.customCards.some(n=>n.type==="arco-climate-modes")||Ze.customCards.push({type:"arco-climate-modes",name:c(void 0,"card.modes.name"),description:c(void 0,"card.modes.description"),preview:!0});var ni=700,ri=5e3,xe=class extends x{constructor(){super(...arguments);this._watched=[]}static getConfigElement(){return document.createElement("arco-climate-editor")}static getStubConfig(e){return{type:"custom:arco-climate",entities:Object.keys(e?.states??{}).filter(i=>i.startsWith("climate.")).slice(0,2).map(i=>({entity:i}))}}setConfig(e){this._config=Jt(e);let t=new Set;this._config.temperature_entity&&t.add(this._config.temperature_entity);for(let i of this._config.entities){t.add(i.entity);for(let r of Object.values(i.modes??{}))for(let s of r??[])s.type==="custom"&&s.entity&&t.add(s.entity)}this._watched=[...t]}getCardSize(){return 6}getGridOptions(){return{columns:6,rows:"auto",min_columns:2}}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._commitTimer),window.clearTimeout(this._clearTimer)}shouldUpdate(e){if(!this._config)return!1;if(e.has("_config")||e.has("_pending"))return!0;let t=e.get("hass");return!t||!this.hass||t.language!==this.hass.language?!0:this._watched.some(i=>t.states[i]!==this.hass.states[i])}willUpdate(e){e.has("hass")&&this._pending?.sent&&this._reconcilePending()}_reconcilePending(){let e=this._pending,t=e&&this.hass?.states[e.entityId];if(!e||!t)return;Object.entries(e.values).every(([r,s])=>Math.abs(_(t.attributes?.[r])-s)<1e-6)&&(window.clearTimeout(this._clearTimer),this._pending=void 0)}_effectiveState(e){let t=e.stateObj,i=this._pending;return!t||!i||i.entityId!==t.entity_id?t:{...t,attributes:{...t.attributes,...i.values}}}_step(e,t){let i=this._config,r=this.hass,s=this._effectiveState(e);if(!i||!r||!s)return;let a=_t(s,e.mode,i.target_modes);if(a.kind==="none")return;let d=C(t.step)&&t.step>0?t.step:to(s,r),u=t.type==="setpoint_up"?1:-1,l=_(s.attributes.min_temp),p=_(s.attributes.max_temp),f=b=>ie(b,Number.isFinite(l)?l:-1/0,Number.isFinite(p)?p:1/0),g=b=>f(Gt(b+u*d,d)),y={};if(a.kind==="single")y.temperature=g(a.value);else{let b=t.target??"both",$=b==="high"?a.low:g(a.low),Z=b==="low"?a.high:g(a.high);$>Z&&(b==="low"?$=Z:Z=$),y.target_temp_low=$,y.target_temp_high=Z}this._pending={entityId:e.entityConfig.entity,values:y,sent:!1},window.clearTimeout(this._commitTimer),window.clearTimeout(this._clearTimer),this._commitTimer=window.setTimeout(()=>this._commit(),ni)}_commit(){let e=this._pending;!e||!this.hass||(this._pending={...e,sent:!0},this._clearTimer=window.setTimeout(()=>this._pending=void 0,ri),Promise.resolve(this.hass.callService("climate","set_temperature",{entity_id:e.entityId,...e.values})).catch(()=>{window.clearTimeout(this._clearTimer),this._pending=void 0}))}render(){let e=this._config;if(!e.entities.length)return m`<ha-card><div class="empty">${c(this.hass,"card.empty")}</div></ha-card>`;let t=Xt(e,this.hass),i=this._effectiveState(t),r=Qt(e,this.hass,t),s=_t(i,t.mode,e.target_modes),a=s.kind==="single"?[s.value]:s.kind==="range"?[s.low,s.high]:[],d=Yt(e,t.entityConfig,t.mode),u=t.mode!=="off"&&!e.target_modes.includes(t.mode),l=Vt({min:d.min,max:d.max,sweep:e.arc_angle,current:r,targets:a,full:u}),p=e.colors[t.mode]??e.colors.off,f=r===void 0?void 0:oo(r,e.decimals),g=io(t.entityConfig,t.mode,e.target_modes),b=`${e.temperature_entity?this.hass?.states?.[e.temperature_entity]?.attributes?.friendly_name??e.temperature_entity:i?.attributes?.friendly_name??t.entityConfig.entity}: ${f?`${f.int}${f.dec?"."+f.dec:""}`:c(this.hass,"card.no_value")}`,$={};for(let R of Ne){let we=e.ui_colors[R];we&&($[`--cac-${he[R]}`]=we)}e.max_size>0&&($["--cac-max"]=`${e.max_size}px`),e.border&&($["--cac-border-w"]=`${e.border_width}px`);let Z=eo(e,t)?m`<div
          class="glow"
          style=${H({"box-shadow":`0 0 ${k(e.glow.size)} 0 color-mix(in srgb, ${p} ${e.glow.opacity}%, transparent)`})}
        ></div>`:h;return m`
      <ha-card style=${H($)}>
        <div class="outer">
          <div class="box">
            <div
              class="wrap"
              style=${H({"--cac-fs":String(e.font_size),"--cac-scale":String(1-2*e.padding/100)})}
            >
              ${Z}
              <svg viewBox="0 0 100 100" role="img" aria-label=${b}>
                <circle class="disc" cx="50" cy="50" r="50"></circle>
                <path class="track" d=${l.track}></path>
                ${l.fill?Oe`<path class="fill" d=${l.fill} style=${H({stroke:p})}></path>`:h}
                ${l.targets.map(R=>Oe`<circle class="tdot" cx=${R.x} cy=${R.y} r=${2}></circle>`)}
                ${l.current?Oe`<circle class="dot" cx=${l.current.x} cy=${l.current.y} r=${2}></circle>`:h}
              </svg>

              <div
                class="center"
                role="button"
                tabindex="0"
                aria-label=${c(this.hass,"card.more_info")}
                @click=${()=>this._moreInfo(t)}
                @keydown=${R=>(R.key==="Enter"||R.key===" ")&&this._moreInfo(t)}
              >
                ${f?m`<span class="int">${f.int}${f.dec?m`<span class="dec ${e.decimals_position}">${f.dec}</span>`:h}</span>`:m`<span class="int">${c(this.hass,"card.no_value")}</span>`}
              </div>

              ${g.length?m`<div class="pills" style=${H({gap:k(e.button.gap)})}>
                    ${g.map((R,we)=>this._renderButton(R,t,s.kind!=="none",{index:we,count:g.length}))}
                  </div>`:h}
            </div>
          </div>
        </div>
      </ha-card>
    `}_pillStyle(e,t){let i=Wt(this._config.button,e,{...t,step:e.type!=="custom"}),r=i.radius,s={"min-width":k(i.width),height:k(i.height),"font-size":k(i.font_size),"--cac-icon":k(i.icon_size),"border-radius":`${k(r.top_left)} ${k(r.top_right)} ${k(r.bottom_right)} ${k(r.bottom_left)}`};return i.background&&(s["background-color"]=i.background),i.color&&(s.color=i.color),H(s)}_moreInfo(e){I(this,"hass-more-info",{entityId:e.entityConfig.entity})}_renderButton(e,t,i,r){if(e.type==="custom")return this._renderCustom(e,r);let s=e.type==="setpoint_up";return m`<button
      class="pill"
      style=${this._pillStyle(e,r)}
      ?disabled=${!i}
      aria-label=${c(this.hass,s?"card.step_up":"card.step_down")}
      @click=${()=>this._step(t,e)}
    >
      <ha-icon .icon=${e.icon??(s?"mdi:plus":"mdi:minus")}></ha-icon>
    </button>`}_renderCustom(e,t){let i=this.hass,r=e.entity?i.states[e.entity]:void 0,d=[(e.show_state??!!e.entity)&&e.entity?this._valueText(e,r):"",e.text].filter(Boolean).join(" "),u=e.tap_action??(e.entity?{action:"more-info"}:void 0);return m`<button
      class="pill"
      style=${this._pillStyle(e,t)}
      aria-label=${d||e.icon||""}
      @click=${l=>{ue(l.currentTarget)||G(this,i,u,e.entity)}}
      @pointerdown=${l=>Pe(l.currentTarget,e.hold_action?()=>G(this,i,e.hold_action,e.entity):void 0)}
      @pointerup=${l=>ee(l.currentTarget)}
      @pointercancel=${l=>ee(l.currentTarget)}
      @pointerleave=${l=>ee(l.currentTarget)}
      @contextmenu=${l=>e.hold_action&&l.preventDefault()}
    >
      ${e.icon?m`<ha-icon .icon=${e.icon}></ha-icon>`:h}
      ${d?m`<span class="label">${d}</span>`:h}
    </button>`}_valueText(e,t){if(!t)return c(this.hass,"card.no_value");let i=e.attribute?t.attributes?.[e.attribute]:t.state;if(i==null)return c(this.hass,"card.no_value");let r=_(i),s;return Number.isFinite(r)?s=new Intl.NumberFormat(Ve(this.hass),{maximumFractionDigits:1}).format(r):!e.attribute&&this.hass?.formatEntityState?s=this.hass.formatEntityState(t):s=String(i),s+(e.unit??"")}};xe.styles=Kt,xe.properties={hass:{attribute:!1},_config:{state:!0},_pending:{state:!0}};customElements.get("arco-climate")||customElements.define("arco-climate",xe);var Xe=window;Xe.customCards=Xe.customCards||[];Xe.customCards.some(n=>n.type==="arco-climate")||Xe.customCards.push({type:"arco-climate",name:"Arco Thermostat",description:c(void 0,"card.description"),preview:!0});console.info("%c ARCO-CLIMATE %c v1.4.1 ","color:#fff;background:#3da5ff;font-weight:700;border-radius:3px 0 0 3px","color:#3da5ff;background:#222;font-weight:700;border-radius:0 3px 3px 0");export{xe as ArcoClimate};
