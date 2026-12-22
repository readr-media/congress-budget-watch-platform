var Pt=Object.defineProperty;var Me=t=>{throw TypeError(t)};var wt=(t,e,s)=>e in t?Pt(t,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[e]=s;var ye=(t,e,s)=>wt(t,typeof e!="symbol"?e+"":e,s),be=(t,e,s)=>e.has(t)||Me("Cannot "+s);var r=(t,e,s)=>(be(t,e,"read from private field"),s?s.call(t):e.get(t)),p=(t,e,s)=>e.has(t)?Me("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,s),u=(t,e,s,n)=>(be(t,e,"write to private field"),n?n.call(t,s):e.set(t,s),s),b=(t,e,s)=>(be(t,e,"access private method"),s);import{r as G,j as St}from"./jsx-runtime-4GcFY1QQ.js";const rt=G.createContext(!1),Ct=()=>G.useContext(rt);rt.Provider;const it=G.createContext(void 0),Rt=t=>{const e=G.useContext(it);if(!e)throw new Error("No QueryClient set, use QueryClientProvider to set one");return e},Ds=({client:t,children:e})=>(G.useEffect(()=>(t.mount(),()=>{t.unmount()}),[t]),St.jsx(it.Provider,{value:t,children:e}));function Dt(){let t=!1;return{clearReset:()=>{t=!1},reset:()=>{t=!0},isReset:()=>t}}const It=G.createContext(Dt()),qt=()=>G.useContext(It);var Ge=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(t){return this.listeners.add(t),this.onSubscribe(),()=>{this.listeners.delete(t),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}},V,j,ee,Ze,Tt=(Ze=class extends Ge{constructor(){super();p(this,V);p(this,j);p(this,ee);u(this,ee,e=>{if(typeof window<"u"&&window.addEventListener){const s=()=>e();return window.addEventListener("visibilitychange",s,!1),()=>{window.removeEventListener("visibilitychange",s)}}})}onSubscribe(){r(this,j)||this.setEventListener(r(this,ee))}onUnsubscribe(){var e;this.hasListeners()||((e=r(this,j))==null||e.call(this),u(this,j,void 0))}setEventListener(e){var s;u(this,ee,e),(s=r(this,j))==null||s.call(this),u(this,j,e(n=>{typeof n=="boolean"?this.setFocused(n):this.onFocus()}))}setFocused(e){r(this,V)!==e&&(u(this,V,e),this.onFocus())}onFocus(){const e=this.isFocused();this.listeners.forEach(s=>{s(e)})}isFocused(){var e;return typeof r(this,V)=="boolean"?r(this,V):((e=globalThis.document)==null?void 0:e.visibilityState)!=="hidden"}},V=new WeakMap,j=new WeakMap,ee=new WeakMap,Ze);const at=new Tt,At={setTimeout:(t,e)=>setTimeout(t,e),clearTimeout:t=>clearTimeout(t),setInterval:(t,e)=>setInterval(t,e),clearInterval:t=>clearInterval(t)};var z,Ne,Xe,Et=(Xe=class{constructor(){p(this,z,At);p(this,Ne,!1)}setTimeoutProvider(t){u(this,z,t)}setTimeout(t,e){return r(this,z).setTimeout(t,e)}clearTimeout(t){r(this,z).clearTimeout(t)}setInterval(t,e){return r(this,z).setInterval(t,e)}clearInterval(t){r(this,z).clearInterval(t)}},z=new WeakMap,Ne=new WeakMap,Xe);const x=new Et;function Ot(t){setTimeout(t,0)}const Ft=typeof window>"u"||"Deno"in globalThis;function he(){}function Is(t,e){return typeof t=="function"?t(e):t}function ot(t){return typeof t=="number"&&t>=0&&t!==1/0}function ut(t,e){return Math.max(t+(e||0)-Date.now(),0)}function R(t,e){return typeof t=="function"?t(e):t}function qs(t,e){const{type:s="all",exact:n,fetchStatus:i,predicate:o,queryKey:c,stale:a}=t;if(c){if(n){if(e.queryHash!==_t(c,e.options))return!1}else if(!ge(e.queryKey,c))return!1}if(s!=="all"){const l=e.isActive();if(s==="active"&&!l||s==="inactive"&&l)return!1}return!(typeof a=="boolean"&&e.isStale()!==a||i&&i!==e.state.fetchStatus||o&&!o(e))}function Ts(t,e){const{exact:s,status:n,predicate:i,mutationKey:o}=t;if(o){if(!e.options.mutationKey)return!1;if(s){if(we(e.options.mutationKey)!==we(o))return!1}else if(!ge(e.options.mutationKey,o))return!1}return!(n&&e.state.status!==n||i&&!i(e))}function _t(t,e){return((e==null?void 0:e.queryKeyHashFn)||we)(t)}function we(t){return JSON.stringify(t,(e,s)=>Se(s)?Object.keys(s).sort().reduce((n,i)=>(n[i]=s[i],n),{}):s)}function ge(t,e){if(t===e)return!0;if(typeof t!=typeof e)return!1;if(t&&e&&typeof t=="object"&&typeof e=="object"){if(Array.isArray(t)!==Array.isArray(e))return!1;if(Array.isArray(t)&&Array.isArray(e)){if(e.length>t.length)return!1;for(let n=0;n<e.length;n++)if(!ge(t[n],e[n]))return!1;return!0}const s=Object.keys(e);for(const n of s)if(!ge(t[n],e[n]))return!1;return!0}return!1}const ct=Object.prototype.hasOwnProperty;function lt(t,e,s=0){if(t===e)return t;if(s>500)return e;const n=Qe(t)&&Qe(e);if(!n&&!(Se(t)&&Se(e)))return e;const i=(n?t:Object.keys(t)).length,o=n?e:Object.keys(e),c=o.length,a=n?new Array(c):{};let l=0;for(let h=0;h<c;h++){const P=n?h:o[h],f=t[P],D=e[P];if(f===D){a[P]=f,(n?h<i:ct.call(t,P))&&l++;continue}if(f===null||D===null||typeof f!="object"||typeof D!="object"){a[P]=D;continue}const T=lt(f,D,s+1);a[P]=T,T===f&&l++}return i===c&&l===i?t:a}function ve(t,e){if(!e||Object.keys(t).length!==Object.keys(e).length)return!1;for(const s of Object.keys(t))if(!ct.call(e,s)||t[s]!==e[s])return!1;return!0}function Qe(t){return Array.isArray(t)&&t.length===Object.keys(t).length}function Se(t){if(!xe(t))return!1;const e=Object.getPrototypeOf(t),s=e==null?void 0:e.constructor;if(s===void 0)return!0;if(typeof s!="function")return!1;const n=s.prototype;return!(!xe(n)||!n.hasOwnProperty("isPrototypeOf")||e!==Object.prototype)}function xe(t){return Object.prototype.toString.call(t)==="[object Object]"}function Ut(t){return new Promise(e=>{x.setTimeout(e,t)})}function Ce(t,e,s){return typeof s.structuralSharing=="function"?s.structuralSharing(t,e):s.structuralSharing!==!1?lt(t,e):e}function As(t){return t}function Ve(t,e,s,n){const i=n?[e,...t]:[...t,e];return s&&i.length>s?n?i.slice(0,s):i.slice(-s):i}const ht=Symbol();function dt(t,e){return!t.queryFn&&(e!=null&&e.initialPromise)?()=>e.initialPromise:!t.queryFn||t.queryFn===ht?()=>Promise.reject(new Error(`Missing queryFn: '${t.queryHash}'`)):t.queryFn}function pt(t,e){return typeof t=="function"?t(...e):!!t}const $e=Symbol();function Nt(t,e,s,n){let i=!1,o;return Object.defineProperties(t,{[$e]:{value:n},signal:{enumerable:!0,get:()=>(o??(o=e()),i||(i=!0,o.aborted?s():o.addEventListener("abort",s,{once:!0})),o)}}),t}let Gt=()=>Ft;const ke=()=>Gt();function $t(t){return{onFetch:(e,s)=>{var P,f,D,T,y;const n=e.options,i=(D=(f=(P=e.fetchOptions)==null?void 0:P.meta)==null?void 0:f.fetchMore)==null?void 0:D.direction,o=((T=e.state.data)==null?void 0:T.pages)||[],c=((y=e.state.data)==null?void 0:y.pageParams)||[];let a={pages:[],pageParams:[]},l=0;const h=async()=>{let C=!1;const A=e,O=g=>{Nt(g,()=>e.signal,()=>C=!0,A[$e])},w=dt(e.options,e.fetchOptions),I=async(g,S,d)=>{if(C)return Promise.reject(e.signal.reason);if(S==null&&g.pages.length)return Promise.resolve(g);const ce=(()=>{const Le={client:e.client,queryKey:e.queryKey,pageParam:S,direction:d?"backward":"forward",meta:e.options.meta};return O(Le),Le})(),me=await w(ce),{maxPages:ze}=e.options;return{pages:Ve(g.pages,me,ze,d),pageParams:Ve(g.pageParams,S,ze,d)}};if(i&&o.length){const g=i==="backward",S=g?kt:We,d={pages:o,pageParams:c};a=await I(d,S(n,d),g)}else{const g=t??o.length;do{const S=l===0?c[0]===void 0?n.initialPageParam:c[0]:We(n,a);if(l>0&&S==null)break;a=await I(a,S),l++}while(l<g)}return a};e.options.persister?e.fetchFn=()=>{var C,A;return(A=(C=e.options).persister)==null?void 0:A.call(C,h,{client:e.client,queryKey:e.queryKey,meta:e.options.meta,signal:e.signal},s)}:e.fetchFn=h}}}function We(t,{pages:e,pageParams:s}){const n=e.length-1;return e.length>0?t.getNextPageParam(e[n],e,s[n],s):void 0}function kt(t,{pages:e,pageParams:s}){var n;return e.length>0?(n=t.getPreviousPageParam)==null?void 0:n.call(t,e[0],e,s[0],s):void 0}const Bt=Ot;function jt(){let t=[],e=0,s=a=>{a()},n=a=>{a()},i=Bt;const o=a=>{e?t.push(a):i(()=>{s(a)})},c=()=>{const a=t;t=[],a.length&&i(()=>{n(()=>{a.forEach(l=>{s(l)})})})};return{batch:a=>{let l;e++;try{l=a()}finally{e--,e||c()}return l},batchCalls:a=>(...l)=>{o(()=>{a(...l)})},schedule:o,setNotifyFunction:a=>{s=a},setBatchNotifyFunction:a=>{n=a},setScheduler:a=>{i=a}}}const Be=jt();var W,et,zt=(et=class{constructor(){p(this,W)}destroy(){this.clearGcTimeout()}scheduleGc(){this.clearGcTimeout(),ot(this.gcTime)&&u(this,W,x.setTimeout(()=>{this.optionalRemove()},this.gcTime))}updateGcTime(t){this.gcTime=Math.max(this.gcTime||0,t??(ke()?1/0:3e5))}clearGcTimeout(){r(this,W)!==void 0&&(x.clearTimeout(r(this,W)),u(this,W,void 0))}},W=new WeakMap,et),te,L,se,tt,Lt=(tt=class extends Ge{constructor(){super();p(this,te,!0);p(this,L);p(this,se);u(this,se,e=>{if(typeof window<"u"&&window.addEventListener){const s=()=>e(!0),n=()=>e(!1);return window.addEventListener("online",s,!1),window.addEventListener("offline",n,!1),()=>{window.removeEventListener("online",s),window.removeEventListener("offline",n)}}})}onSubscribe(){r(this,L)||this.setEventListener(r(this,se))}onUnsubscribe(){var e;this.hasListeners()||((e=r(this,L))==null||e.call(this),u(this,L,void 0))}setEventListener(e){var s;u(this,se,e),(s=r(this,L))==null||s.call(this),u(this,L,e(this.setOnline.bind(this)))}setOnline(e){r(this,te)!==e&&(u(this,te,e),this.listeners.forEach(s=>{s(e)}))}isOnline(){return r(this,te)}},te=new WeakMap,L=new WeakMap,se=new WeakMap,tt);const ft=new Lt;function Mt(t){return Math.min(1e3*2**t,3e4)}function mt(t){return(t??"online")==="online"?ft.isOnline():!0}var Re=class extends Error{constructor(t){super("CancelledError"),this.revert=t==null?void 0:t.revert,this.silent=t==null?void 0:t.silent}};function Qt(t){let e=!1,s=0,n,i="pending",o,c;const a=new Promise((w,I)=>{o=w,c=I});a.catch(he);const l=()=>i!=="pending",h=w=>{var I;if(!l()){const g=new Re(w);C(g),(I=t.onCancel)==null||I.call(t,g)}},P=()=>{e=!0},f=()=>{e=!1},D=()=>at.isFocused()&&(t.networkMode==="always"||ft.isOnline())&&t.canRun(),T=()=>mt(t.networkMode)&&t.canRun(),y=w=>{l()||(n==null||n(),i="resolved",o(w))},C=w=>{l()||(n==null||n(),i="rejected",c(w))},A=w=>new Promise(I=>{var g;n=S=>{(l()||w())&&I(S)},(g=t.onPause)==null||g.call(t)}).then(()=>{var I;n=void 0,l()||(I=t.onContinue)==null||I.call(t)}),O=()=>{if(l())return;let w;const I=s===0?t.initialPromise:void 0;try{w=I??t.fn()}catch(g){w=Promise.reject(g)}Promise.resolve(w).then(y).catch(g=>{var me;if(l())return;const S=t.retry??(ke()?0:3),d=t.retryDelay??Mt,Q=typeof d=="function"?d(s,g):d,ce=S===!0||typeof S=="number"&&s<S||typeof S=="function"&&S(s,g);if(e||!ce){C(g);return}s++,(me=t.onFail)==null||me.call(t,s,g),Ut(Q).then(()=>l()||D()?void 0:A(D)).then(()=>{e?C(g):O()})})};return{promise:a,status:()=>i,cancel:h,continue:()=>(n==null||n(),a),cancelRetry:P,continueRetry:f,canStart:T,start:()=>(T()?O():A(T).then(O),a)}}var ne,K,re,N,Y,q,k,de,H,U,De,$,st,Es=(st=class extends zt{constructor(e){super();p(this,U);p(this,ne);p(this,K);p(this,re);p(this,N);p(this,Y);p(this,q);p(this,k);p(this,de);p(this,H);u(this,H,!1),u(this,de,e.defaultOptions),this.setOptions(e.options),this.observers=[],u(this,Y,e.client),u(this,N,r(this,Y).getQueryCache()),this.queryKey=e.queryKey,this.queryHash=e.queryHash,u(this,K,Ye(this.options)),this.state=e.state??r(this,K),this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return r(this,ne)}get promise(){var e;return(e=r(this,q))==null?void 0:e.promise}setOptions(e){if(this.options={...r(this,de),...e},e!=null&&e._type&&u(this,ne,e._type),this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){const s=Ye(this.options);s.data!==void 0&&(this.setState(Ke(s.data,s.dataUpdatedAt)),u(this,K,s))}}optionalRemove(){!this.observers.length&&this.state.fetchStatus==="idle"&&r(this,N).remove(this)}setData(e,s){const n=Ce(this.state.data,e,this.options);return b(this,U,$).call(this,{data:n,type:"success",dataUpdatedAt:s==null?void 0:s.updatedAt,manual:s==null?void 0:s.manual}),n}setState(e){b(this,U,$).call(this,{type:"setState",state:e})}cancel(e){var n,i;const s=(n=r(this,q))==null?void 0:n.promise;return(i=r(this,q))==null||i.cancel(e),s?s.then(he).catch(he):Promise.resolve()}destroy(){this.cancel({silent:!0}),super.destroy()}get resetState(){return r(this,K)}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some(e=>R(e.options.enabled,this)!==!1)}isDisabled(){return this.getObserversCount()>0?!this.isActive():this.options.queryFn===ht||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){return this.state.data===void 0?!1:this.getObserversCount()>0?this.observers.some(e=>R(e.options.staleTime,this)==="static"):!1}isStale(){return this.getObserversCount()>0?this.observers.some(e=>e.getCurrentResult().isStale):this.state.data===void 0||this.state.isInvalidated}isStaleByTime(e=0){return this.state.data===void 0?!0:e==="static"?!1:this.state.isInvalidated?!0:!ut(this.state.dataUpdatedAt,e)}onFocus(){var e,s;(e=this.observers.find(n=>n.shouldFetchOnWindowFocus()))==null||e.refetch({cancelRefetch:!1}),(s=r(this,q))==null||s.continue()}onOnline(){var e,s;(e=this.observers.find(n=>n.shouldFetchOnReconnect()))==null||e.refetch({cancelRefetch:!1}),(s=r(this,q))==null||s.continue()}addObserver(e){this.observers.includes(e)||(this.observers.push(e),this.clearGcTimeout(),r(this,N).notify({type:"observerAdded",query:this,observer:e}))}removeObserver(e){const s=this.observers.indexOf(e);s!==-1&&(this.observers.splice(s,1),this.observers.length||(r(this,q)&&(r(this,H)||this.state.fetchStatus==="paused"&&this.state.status==="pending"?r(this,q).cancel({revert:!0}):r(this,q).cancelRetry()),b(this,U,De).call(this)),r(this,N).notify({type:"observerRemoved",query:this,observer:e}))}getObserversCount(){return this.observers.length}invalidate(){this.state.isInvalidated||b(this,U,$).call(this,{type:"invalidate"})}async fetch(e,s){var P,f,D,T;if(this.state.fetchStatus!=="idle"&&((P=r(this,q))==null?void 0:P.status())!=="rejected"){if(this.state.data!==void 0&&(s!=null&&s.cancelRefetch))this.cancel({silent:!0});else if(r(this,q)&&r(this,k))return r(this,q).continueRetry(),r(this,k)}if(e&&this.setOptions(e),!this.options.queryFn){const y=this.observers.find(C=>C.options.queryFn);y&&this.setOptions(y.options)}const n=new AbortController,i=y=>{Object.defineProperties(y,{[$e]:{value:n.signal,enumerable:!0},signal:{enumerable:!0,get:()=>(u(this,H,!0),n.signal)}})},o=()=>{const y=dt(this.options,s),A=(()=>{const O={client:r(this,Y),queryKey:this.queryKey,meta:this.meta};return i(O),O})();return u(this,H,!1),this.options.persister?this.options.persister(y,A,this):y(A)},a=(()=>{const y={fetchOptions:s,options:this.options,queryKey:this.queryKey,client:r(this,Y),state:this.state,fetchFn:o};return i(y),y})();(f=r(this,ne)==="infinite"?$t(this.options.pages):this.options.behavior)==null||f.onFetch(a,this),u(this,re,this.state),(this.state.fetchStatus==="idle"||this.state.fetchMeta!==((D=a.fetchOptions)==null?void 0:D.meta))&&b(this,U,$).call(this,{type:"fetch",meta:(T=a.fetchOptions)==null?void 0:T.meta});const l=u(this,q,Qt({initialPromise:s==null?void 0:s.initialPromise,fn:a.fetchFn,onCancel:y=>{y instanceof Re&&y.revert&&this.setState({...r(this,re),fetchStatus:"idle"}),n.abort()},onFail:(y,C)=>{b(this,U,$).call(this,{type:"failed",failureCount:y,error:C})},onPause:()=>{b(this,U,$).call(this,{type:"pause"})},onContinue:()=>{b(this,U,$).call(this,{type:"continue"})},retry:a.options.retry,retryDelay:a.options.retryDelay,networkMode:a.options.networkMode,canRun:()=>!0})),h=(async()=>{var y,C,A,O,w,I,g,S;try{const d=await l.promise;if(d===void 0)throw new Error(`${this.queryHash} data is undefined`);return this.setData(d),(C=(y=r(this,N).config).onSuccess)==null||C.call(y,d,this),(O=(A=r(this,N).config).onSettled)==null||O.call(A,d,this.state.error,this),d}catch(d){if(d instanceof Re){if(d.silent){if(r(this,q)!==l&&r(this,k))return r(this,k);throw d}else if(d.revert){if(this.state.data===void 0)throw d;return this.state.data}}throw b(this,U,$).call(this,{type:"error",error:d}),(I=(w=r(this,N).config).onError)==null||I.call(w,d,this),(S=(g=r(this,N).config).onSettled)==null||S.call(g,this.state.data,d,this),d}finally{r(this,q)===l&&(u(this,q,void 0),u(this,k,void 0)),b(this,U,De).call(this)}})();return u(this,k,h),l.start(),h}},ne=new WeakMap,K=new WeakMap,re=new WeakMap,N=new WeakMap,Y=new WeakMap,q=new WeakMap,k=new WeakMap,de=new WeakMap,H=new WeakMap,U=new WeakSet,De=function(){r(this,N).get(this.queryHash)===this&&this.scheduleGc()},$=function(e){const s=n=>{switch(e.type){case"failed":return{...n,fetchFailureCount:e.failureCount,fetchFailureReason:e.error};case"pause":return{...n,fetchStatus:"paused"};case"continue":return{...n,fetchStatus:"fetching"};case"fetch":return{...n,...yt(n.data,this.options),fetchMeta:e.meta??null};case"success":{const i={...n,...Ke(e.data,e.dataUpdatedAt),dataUpdateCount:n.dataUpdateCount+1,...!e.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return u(this,re,e.manual?i:void 0),i}case"error":{const i=e.error;return{...n,error:i,errorUpdateCount:n.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:n.fetchFailureCount+1,fetchFailureReason:i,fetchStatus:"idle",status:"error",isInvalidated:!0}}case"invalidate":return{...n,isInvalidated:!0};case"setState":return{...n,...e.state}}};this.state=s(this.state),Be.batch(()=>{this.observers.slice().forEach(n=>{n.onQueryUpdate()}),r(this,N).notify({query:this,type:"updated",action:e})})},st);function yt(t,e){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:mt(e.networkMode)?"fetching":"paused",...t===void 0&&{error:null,status:"pending"}}}function Ke(t,e){return{data:t,dataUpdatedAt:e??Date.now(),error:null,isInvalidated:!1,status:"success"}}function Ye(t){const e=typeof t.initialData=="function"?t.initialData():t.initialData,s=e!==void 0,n=s?typeof t.initialDataUpdatedAt=="function"?t.initialDataUpdatedAt():t.initialDataUpdatedAt:0;return{data:e,dataUpdateCount:0,dataUpdatedAt:s?n??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:s?"success":"pending",fetchStatus:"idle"}}var F,m,pe,_,ie,B,fe,J,ae,oe,Z,X,M,ue,v,le,Ie,qe,Te,Ae,Ee,Oe,Fe,_e,nt,xt=(nt=class extends Ge{constructor(e,s){super();p(this,v);p(this,F);p(this,m);p(this,pe);p(this,_);p(this,ie);p(this,B);p(this,fe);p(this,J);p(this,ae);p(this,oe);p(this,Z);p(this,X);p(this,M);p(this,ue,new Set);this.options=s,u(this,F,e),u(this,B,null),this.bindMethods(),this.setOptions(s)}bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){this.listeners.size===1&&(r(this,m).addObserver(this),He(r(this,m),this.options)?b(this,v,le).call(this):this.updateResult(),b(this,v,Ee).call(this))}onUnsubscribe(){this.hasListeners()||this.destroy()}shouldFetchOnReconnect(){return Ue(r(this,m),this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return Ue(r(this,m),this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,b(this,v,Oe).call(this),b(this,v,Fe).call(this),r(this,m).removeObserver(this)}setOptions(e){const s=this.options,n=r(this,m);if(this.options=r(this,F).defaultQueryOptions(e),this.options.enabled!==void 0&&typeof this.options.enabled!="boolean"&&typeof this.options.enabled!="function"&&typeof R(this.options.enabled,r(this,m))!="boolean")throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");b(this,v,_e).call(this),r(this,m).setOptions(this.options),s._defaulted&&!ve(this.options,s)&&r(this,F).getQueryCache().notify({type:"observerOptionsUpdated",query:r(this,m),observer:this});const i=this.hasListeners();i&&Je(r(this,m),n,this.options,s)&&b(this,v,le).call(this),this.updateResult(),i&&(r(this,m)!==n||R(this.options.enabled,r(this,m))!==R(s.enabled,r(this,m))||R(this.options.staleTime,r(this,m))!==R(s.staleTime,r(this,m)))&&b(this,v,qe).call(this);const o=b(this,v,Te).call(this);i&&(r(this,m)!==n||R(this.options.enabled,r(this,m))!==R(s.enabled,r(this,m))||o!==r(this,M))&&b(this,v,Ae).call(this,o)}getOptimisticResult(e){const s=r(this,F).getQueryCache().build(r(this,F),e),n=this.createResult(s,e);return ve(this.getCurrentResult(),n)||(u(this,_,n),u(this,ie,e)),n}getCurrentResult(){return r(this,_)}trackResult(e,s){return new Proxy(e,{get:(n,i)=>(this.trackProp(i),s==null||s(i),Reflect.get(n,i))})}trackProp(e){r(this,ue).add(e)}getCurrentQuery(){return r(this,m)}refetch({...e}={}){return this.fetch({...e})}fetchOptimistic(e){const s=r(this,F).defaultQueryOptions(e),n=r(this,F).getQueryCache().build(r(this,F),s);let i=()=>{},o;const c=new Promise(a=>{o=a,i=r(this,F).getQueryCache().subscribe(l=>{l.type==="updated"&&l.query.queryHash===n.queryHash&&n.state.data!==void 0&&(i(),a(this.createResult(n,s)))})});return Promise.race([n.fetch(s).then(()=>{const a=this.createResult(n,s);return o==null||o(a),a}).finally(()=>{i()}),c])}fetch(e){return b(this,v,le).call(this,{...e,cancelRefetch:e.cancelRefetch??!0}).then(()=>(this.updateResult(),r(this,_)))}createResult(e,s){var S;const n=r(this,m),i=this.options,o=r(this,_),c=r(this,ie),a=e!==n?e.state:r(this,pe),{state:l}=e;let h={...l},P=!1,f;if(s._optimisticResults){const d=this.hasListeners(),Q=!d&&He(e,s),ce=d&&Je(e,n,s,i);(Q||ce)&&(h={...h,...yt(l.data,e.options)}),s._optimisticResults==="isRestoring"&&(h.fetchStatus="idle")}let{error:D,errorUpdatedAt:T,status:y}=h;f=h.data;let C=!1;if(s.placeholderData!==void 0&&f===void 0&&y==="pending"){let d;const Q=(o==null?void 0:o.isPlaceholderData)&&s.placeholderData===(c==null?void 0:c.placeholderData);Q?(d=o.data,C=!0):d=typeof s.placeholderData=="function"?s.placeholderData((S=r(this,oe))==null?void 0:S.state.data,r(this,oe)):s.placeholderData,(Q||d!==void 0)&&(y="success",f=Ce(s.select&&!C?r(this,J):o==null?void 0:o.data,d,s),P=!0)}if(s.select&&f!==void 0&&!C)if(f===r(this,J)&&s.select===r(this,fe))f=r(this,ae);else try{u(this,fe,s.select),u(this,J,f),f=s.select(f),f=Ce(o==null?void 0:o.data,f,s),u(this,ae,f),u(this,B,null)}catch(d){u(this,B,d)}else f===void 0&&(u(this,J,void 0),u(this,B,null));r(this,B)&&(D=r(this,B),f=r(this,ae),T=(o==null?void 0:o.error)===D?o.errorUpdatedAt:Date.now(),y="error",P=!1);const A=h.fetchStatus==="fetching",O=y==="pending",w=y==="error",I=O&&A,g=f!==void 0;return{status:y,fetchStatus:h.fetchStatus,isPending:O,isSuccess:y==="success",isError:w,isInitialLoading:I,isLoading:I,data:f,dataUpdatedAt:h.dataUpdatedAt,error:D,errorUpdatedAt:T,failureCount:h.fetchFailureCount,failureReason:h.fetchFailureReason,errorUpdateCount:h.errorUpdateCount,isFetched:e.isFetched(),isFetchedAfterMount:h.dataUpdateCount>a.dataUpdateCount||h.errorUpdateCount>a.errorUpdateCount,isFetching:A,isRefetching:A&&!O,isLoadingError:w&&!g,isPaused:h.fetchStatus==="paused",isPlaceholderData:P,isRefetchError:w&&g,isStale:je(e,s),refetch:this.refetch,isEnabled:R(s.enabled,e)!==!1}}updateResult(){const e=r(this,_),s=this.createResult(r(this,m),this.options);if(u(this,ie,this.options),r(this,m).state.data!==void 0&&u(this,oe,r(this,m)),ve(s,e))return;u(this,_,s);const i=(()=>{if(!e)return!0;const{notifyOnChangeProps:o}=this.options,c=typeof o=="function"?o():o;if(c==="all"||!c&&!r(this,ue).size||this.options.throwOnError&&r(this,_).error!==e.error)return!0;for(const a of c??r(this,ue))if(r(this,_)[a]!==e[a])return!0;return!1})();Be.batch(()=>{i&&this.listeners.forEach(o=>{o(r(this,_))}),r(this,F).getQueryCache().notify({query:r(this,m),type:"observerResultsUpdated"})})}onQueryUpdate(){this.updateResult(),this.hasListeners()&&b(this,v,Ee).call(this)}},F=new WeakMap,m=new WeakMap,pe=new WeakMap,_=new WeakMap,ie=new WeakMap,B=new WeakMap,fe=new WeakMap,J=new WeakMap,ae=new WeakMap,oe=new WeakMap,Z=new WeakMap,X=new WeakMap,M=new WeakMap,ue=new WeakMap,v=new WeakSet,le=function(e){b(this,v,_e).call(this);let s=r(this,m).fetch(this.options,e);return e!=null&&e.throwOnError||(s=s.catch(he)),s},Ie=function(e){return!ke()&&R(this.options.enabled,r(this,m))!==!1&&ot(e)},qe=function(){b(this,v,Oe).call(this);const e=R(this.options.staleTime,r(this,m));if(r(this,_).isStale||!b(this,v,Ie).call(this,e))return;const s=ut(r(this,_).dataUpdatedAt,e)+1;u(this,Z,x.setTimeout(()=>{r(this,_).isStale||this.updateResult()},s))},Te=function(){return R(this.options.refetchInterval,r(this,m))??!1},Ae=function(e){b(this,v,Fe).call(this),u(this,M,e),!(r(this,M)===0||!b(this,v,Ie).call(this,r(this,M)))&&u(this,X,x.setInterval(()=>{(this.options.refetchIntervalInBackground||at.isFocused())&&b(this,v,le).call(this)},r(this,M)))},Ee=function(){b(this,v,qe).call(this),b(this,v,Ae).call(this,b(this,v,Te).call(this))},Oe=function(){r(this,Z)!==void 0&&(x.clearTimeout(r(this,Z)),u(this,Z,void 0))},Fe=function(){r(this,X)!==void 0&&(x.clearInterval(r(this,X)),u(this,X,void 0))},_e=function(){const e=r(this,F).getQueryCache().build(r(this,F),this.options);if(e===r(this,m))return;const s=r(this,m);u(this,m,e),u(this,pe,e.state),this.hasListeners()&&(s==null||s.removeObserver(this),e.addObserver(this))},nt);function Vt(t,e){return R(e.enabled,t)!==!1&&t.state.data===void 0&&!(t.state.status==="error"&&R(e.retryOnMount,t)===!1)}function He(t,e){return Vt(t,e)||t.state.data!==void 0&&Ue(t,e,e.refetchOnMount)}function Ue(t,e,s){if(R(e.enabled,t)!==!1&&R(e.staleTime,t)!=="static"){const n=R(s,t);return n==="always"||n!==!1&&je(t,e)}return!1}function Je(t,e,s,n){return(t!==e||R(n.enabled,t)===!1)&&(!s.suspense||t.state.status!=="error")&&je(t,s)}function je(t,e){return R(e.enabled,t)!==!1&&t.isStaleByTime(R(e.staleTime,t))}const Wt=(t,e,s)=>{const n=(s==null?void 0:s.state.status)==="error"&&typeof t.throwOnError=="function"?pt(t.throwOnError,[s.state.error,s]):t.throwOnError;(t.suspense||n)&&(e.isReset()||(t.retryOnMount=!1))},Kt=t=>{G.useEffect(()=>{t.clearReset()},[t])},Yt=({result:t,errorResetBoundary:e,throwOnError:s,query:n,suspense:i})=>t.isError&&!e.isReset()&&!t.isFetching&&n&&(i&&t.data===void 0||pt(s,[t.error,n])),Ht=t=>{if(t.suspense){const s=i=>i==="static"?i:Math.max(i??1e3,1e3),n=t.staleTime;t.staleTime=typeof n=="function"?(...i)=>s(n(...i)):s(n),typeof t.gcTime=="number"&&(t.gcTime=Math.max(t.gcTime,1e3))}},Jt=(t,e)=>(t==null?void 0:t.suspense)&&e.isPending,Zt=(t,e,s)=>e.fetchOptimistic(t).catch(()=>{s.clearReset()});function Xt(t,e,s){const n=Ct(),i=qt(),o=Rt(),c=o.defaultQueryOptions(t),a=o.getQueryCache().get(c.queryHash),l=t.subscribed!==!1;c._optimisticResults=n?"isRestoring":l?"optimistic":void 0,Ht(c),Wt(c,i,a),Kt(i);const[h]=G.useState(()=>new e(o,c)),P=h.getOptimisticResult(c);G.useEffect(()=>{h.setOptions(c)},[c,h]);const f=!n&&l;if(G.useSyncExternalStore(G.useCallback(D=>{const T=f?h.subscribe(Be.batchCalls(D)):he;return h.updateResult(),T},[h,f]),()=>h.getCurrentResult(),()=>h.getCurrentResult()),Jt(c,P))throw Zt(c,h,i);if(Yt({result:P,errorResetBoundary:i,throwOnError:c.throwOnError,query:a,suspense:c.suspense}))throw P.error;return c.notifyOnChangeProps?P:h.trackResult(P)}function Os(t,e){return Xt(t,xt)}const gt={};var Pe={};const es="https://ly-budget-gql-prod-702918025200.asia-east1.run.app/api/graphql",ts="https://ly-budget-gql-dev-702918025200.asia-east1.run.app/api/graphql",ss=()=>typeof import.meta<"u"&&typeof gt<"u"?"https://ly-budget-gql-dev-702918025200.asia-east1.run.app/api/graphql":typeof process<"u"?Pe.VITE_GQL_ENDPOINT??Pe.GQL_ENDPOINT??Pe.GRAPHQL_ENDPOINT??null:null,ns=()=>typeof import.meta<"u"&&typeof gt<"u"||typeof process<"u"?"production":null,rs=ss(),bt=ns();console.log({mode:bt});const vt=rs??(bt==="production"?es:ts);console.log({GQL_ENDPOINTS:vt});const Fs="/";async function _s(t,...[e]){const s=await fetch(vt,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/graphql-response+json"},body:JSON.stringify({query:t,variables:e})});if(!s.ok)throw new Error("Network response was not ok");return(await s.json()).data}var is=(t=>(t.Asc="asc",t.Desc="desc",t))(is||{}),as=(t=>(t.Freeze="freeze",t.Other="other",t.Reduce="reduce",t))(as||{});class E extends String{constructor(s,n){super(s);ye(this,"__apiType");ye(this,"value");ye(this,"__meta__");this.value=s,this.__meta__=n}toString(){return this.value}}const Us=new E(`
    fragment VisualizationProposalBase on Proposal {
  id
  freezeAmount
  reductionAmount
  isTotalReduction
  proposalTypes
  coSigners {
    id
    name
  }
  proposers {
    id
    name
    party {
      name
      color
    }
  }
}
    `,{fragmentName:"VisualizationProposalBase"}),Ns=new E(`
    fragment VisualizationProposalWithContext on Proposal {
  ...VisualizationProposalBase
  government {
    name
    category
  }
  year {
    year
  }
}
    fragment VisualizationProposalBase on Proposal {
  id
  freezeAmount
  reductionAmount
  isTotalReduction
  proposalTypes
  coSigners {
    id
    name
  }
  proposers {
    id
    name
    party {
      name
      color
    }
  }
}`,{fragmentName:"VisualizationProposalWithContext"}),os=new E(`
    query GetLatestBudgetYear($skip: Int!, $take: Int!) {
  budgetYears(orderBy: [{year: desc}], skip: $skip, take: $take) {
    year
    budgetProgress
    dataProgress
    unfreezeProgress
  }
}
    `),us=new E(`
    query GetBudgetYearsList {
  budgetYears(orderBy: [{year: desc}]) {
    id
    year
  }
}
    `),cs=new E(`
    query GetBudgetsWithGovernment {
  budgets {
    id
    type
    year
    projectName
    projectDescription
    budgetAmount
    majorCategory
    mediumCategory
    minorCategory
    description
    government {
      id
      name
      category
    }
  }
  budgetsCount
}
    `),ls=new E(`
    query GetGovernments {
  governments {
    id
    name
    category
    description
  }
}
    `),hs=new E(`
    query GetProposalGovernments($where: ProposalWhereInput!) {
  proposals(where: {AND: [$where, {publishStatus: {equals: "published"}}]}) {
    government {
      id
      name
      category
      description
    }
  }
}
    `),ds=new E(`
    query GetPeopleList {
  peopleList(orderBy: [{name: asc}]) {
    id
    name
    type
    description
    party {
      id
      name
    }
  }
}
    `),ps=new E(`
    query RecognitionImages {
  recognitionImages(where: {verificationStatus: {equals: "verified"}}) {
    result
  }
  recognitionImagesCount
}
    `),fs=new E(`
    query GetProposalDiscussions($id: ID!) {
  proposalDiscussions(
    where: {proposals: {some: {id: {equals: $id}}}, publishStatus: {equals: "published"}}
  ) {
    id
    committee
    caseNumber
    outcome
    outcomeConfirmation
    excerpt
    meeting {
      id
      displayName
      meetingDate
      location
      meetingRecordUrl
    }
  }
}
    `),ms=new E(`
    query People($where: PeopleWhereUniqueInput!) {
  people(where: $where) {
    id
    name
    description
    party {
      id
      color
      name
    }
    term {
      termNumber
      id
    }
    termCount
    committees {
      id
      name
      session
      term {
        id
        startDate
        termNumber
      }
    }
  }
}
    `),ys=new E(`
    query GetProposalsOrderedByIdDesc {
  proposals(orderBy: [{id: desc}], where: {publishStatus: {equals: "published"}}) {
    id
    description
    reason
    publishStatus
    result
    freezeAmount
    reductionAmount
    isTotalReduction
    cost
    budgetImageUrl
    proposalTypes
    recognitionAnswer
    unfreezeStatus
    government {
      id
      name
      category
      description
    }
    budget {
      id
      projectName
      budgetAmount
      year
      type
      majorCategory
      mediumCategory
      minorCategory
    }
    proposers {
      id
      name
      type
      description
    }
    coSigners {
      id
      name
      type
    }
  }
  proposalsCount(where: {publishStatus: {equals: "published"}})
}
    `),gs=new E(`
    query GetProposalById($id: ID!) {
  proposals(
    take: 1
    where: {id: {equals: $id}, publishStatus: {equals: "published"}}
  ) {
    id
    description
    reason
    publishStatus
    result
    freezeAmount
    reductionAmount
    isTotalReduction
    cost
    budgetImageUrls
    budgetImageUrl
    proposalTypes
    recognitionAnswer
    unfreezeStatus
    unfreezeReport
    react_angry
    react_disappoint
    react_good
    react_whatever
    historicalParentProposals {
      id
      publishStatus
    }
    mergedParentProposals {
      id
      publishStatus
      proposers {
        id
        name
      }
    }
    government {
      id
      name
      category
      description
    }
    budget {
      id
      projectName
      projectDescription
      budgetAmount
      budgetUrl
      lastYearSettlement
      year
      type
      majorCategory
      mediumCategory
      minorCategory
      description
    }
    proposers {
      id
      name
      type
      description
    }
    coSigners {
      id
      name
      type
    }
    meetings(orderBy: [{meetingDate: desc}]) {
      id
      displayName
      meetingDate
      description
      location
      meetingRecordUrl
      type
      committee {
        displayName
        name
        endDate
        startDate
      }
    }
    unfreezeHistory {
      id
      displayName
      meetingDate
      description
      location
      meetingRecordUrl
      type
      committee {
        displayName
        name
        endDate
        startDate
      }
    }
    mergedProposals(where: {publishStatus: {equals: "published"}}) {
      id
      proposers {
        id
        name
      }
    }
    historicalProposals(where: {publishStatus: {equals: "published"}}) {
      id
      meetings {
        id
      }
      proposers {
        id
        name
      }
    }
  }
}
    `),bs=new E(`
    query GetProposalYears {
  budgetYears(orderBy: [{year: desc}]) {
    id
    year
    budgetProgress
    dataProgress
    unfreezeProgress
  }
}
    `),vs=new E(`
    query GetPaginatedProposals($skip: Int!, $take: Int!, $orderBy: [ProposalOrderByInput!]!, $where: ProposalWhereInput!) {
  proposals(
    skip: $skip
    take: $take
    orderBy: $orderBy
    where: {AND: [$where, {publishStatus: {equals: "published"}}]}
  ) {
    id
    description
    year {
      id
      year
    }
    unfreezeStatus
    meetings {
      id
      type
      committee {
        displayName
        name
        endDate
        startDate
      }
    }
    reason
    result
    freezeAmount
    reductionAmount
    isTotalReduction
    cost
    proposalTypes
    react_angry
    react_disappoint
    react_good
    react_whatever
    government {
      id
      name
      category
    }
    budget {
      id
      budgetAmount
    }
    proposers {
      id
      name
    }
  }
  proposalsCount(where: {AND: [$where, {publishStatus: {equals: "published"}}]})
}
    `),Ps=new E(`
    mutation UPDATE_PROPOSAL_REACTS($where: ProposalWhereUniqueInput!, $data: ProposalUpdateInput!) {
  updateProposal(where: $where, data: $data) {
    id
    react_angry
    react_disappoint
    react_good
    react_whatever
  }
}
    `),ws=new E(`
    query GetVisualizationProposals($where: ProposalWhereInput!, $take: Int = 100) {
  proposals(
    take: $take
    orderBy: [{id: asc}]
    where: {AND: [$where, {publishStatus: {equals: "published"}, mergedParentProposals: null, historicalParentProposals: null}]}
  ) {
    id
    ...VisualizationProposalWithContext
  }
}
    fragment VisualizationProposalWithContext on Proposal {
  ...VisualizationProposalBase
  government {
    name
    category
  }
  year {
    year
  }
}
fragment VisualizationProposalBase on Proposal {
  id
  freezeAmount
  reductionAmount
  isTotalReduction
  proposalTypes
  coSigners {
    id
    name
  }
  proposers {
    id
    name
    party {
      name
      color
    }
  }
}`),Ss={"\n  query GetLatestBudgetYear($skip: Int!, $take: Int!) {\n    budgetYears(orderBy: [{ year: desc }], skip: $skip, take: $take) {\n      year\n      budgetProgress\n      dataProgress\n      unfreezeProgress\n    }\n  }\n":os,"\n  query GetBudgetYearsList {\n    budgetYears(orderBy: [{ year: desc }]) {\n      id\n      year\n    }\n  }\n":us,"\n  query GetBudgetsWithGovernment {\n    budgets {\n      id\n      type\n      year\n      projectName\n      projectDescription\n      budgetAmount\n      majorCategory\n      mediumCategory\n      minorCategory\n      description\n      government {\n        id\n        name\n        category\n      }\n    }\n    budgetsCount\n  }\n":cs,"\n  query GetGovernments {\n    governments {\n      id\n      name\n      category\n      description\n    }\n  }\n":ls,'\n  query GetProposalGovernments($where: ProposalWhereInput!) {\n    proposals(\n      where: { AND: [$where, { publishStatus: { equals: "published" } }] }\n    ) {\n      government {\n        id\n        name\n        category\n        description\n      }\n    }\n  }\n':hs,"\n  query GetPeopleList {\n    peopleList(orderBy: [{ name: asc }]) {\n      id\n      name\n      type\n      description\n      party {\n        id\n        name\n      }\n    }\n  }\n":ds,'\n  query RecognitionImages {\n    recognitionImages(where: { verificationStatus: { equals: "verified" } }) {\n      result\n    }\n    recognitionImagesCount\n  }\n':ps,'\n  query GetProposalDiscussions($id: ID!) {\n    proposalDiscussions(\n      where: {\n        proposals: { some: { id: { equals: $id } } }\n        publishStatus: { equals: "published" }\n      }\n    ) {\n      id\n      committee\n      caseNumber\n      outcome\n      outcomeConfirmation\n      excerpt\n      meeting {\n        id\n        displayName\n        meetingDate\n        location\n        meetingRecordUrl\n      }\n    }\n  }\n':fs,"\n  query People($where: PeopleWhereUniqueInput!) {\n    people(where: $where) {\n      id\n      name\n      description\n      party {\n        id\n        color\n        name\n      }\n      term {\n        termNumber\n        id\n      }\n      termCount\n      committees {\n        id\n        name\n        session\n        term {\n          id\n          startDate\n          termNumber\n        }\n      }\n    }\n  }\n":ms,'\n  query GetProposalsOrderedByIdDesc {\n    proposals(\n      orderBy: [{ id: desc }]\n      where: { publishStatus: { equals: "published" } }\n    ) {\n      id\n      description\n      reason\n      publishStatus\n      result\n      freezeAmount\n      reductionAmount\n      isTotalReduction\n      cost\n      budgetImageUrl\n      proposalTypes\n      recognitionAnswer\n      unfreezeStatus\n      government {\n        id\n        name\n        category\n        description\n      }\n      budget {\n        id\n        projectName\n        budgetAmount\n        year\n        type\n        majorCategory\n        mediumCategory\n        minorCategory\n      }\n      proposers {\n        id\n        name\n        type\n        description\n      }\n      coSigners {\n        id\n        name\n        type\n      }\n    }\n    proposalsCount(where: { publishStatus: { equals: "published" } })\n  }\n':ys,'\n  query GetProposalById($id: ID!) {\n    proposals(\n      take: 1\n      where: { id: { equals: $id }, publishStatus: { equals: "published" } }\n    ) {\n      id\n      description\n      reason\n      publishStatus\n      result\n      freezeAmount\n      reductionAmount\n      isTotalReduction\n      cost\n      budgetImageUrls\n      budgetImageUrl\n      proposalTypes\n      recognitionAnswer\n      unfreezeStatus\n      unfreezeReport\n      react_angry\n      react_disappoint\n      react_good\n      react_whatever\n      historicalParentProposals {\n        id\n        publishStatus\n      }\n      mergedParentProposals {\n        id\n        publishStatus\n        proposers {\n          id\n          name\n        }\n      }\n      government {\n        id\n        name\n        category\n        description\n      }\n      budget {\n        id\n        projectName\n        projectDescription\n        budgetAmount\n        budgetUrl\n        lastYearSettlement\n        year\n        type\n        majorCategory\n        mediumCategory\n        minorCategory\n        description\n      }\n      proposers {\n        id\n        name\n        type\n        description\n      }\n      coSigners {\n        id\n        name\n        type\n      }\n      meetings(orderBy: [{ meetingDate: desc }]) {\n        id\n        displayName\n        meetingDate\n        description\n        location\n        meetingRecordUrl\n        type\n        committee {\n          displayName\n          name\n          endDate\n          startDate\n        }\n      }\n      unfreezeHistory {\n        id\n        displayName\n        meetingDate\n        description\n        location\n        meetingRecordUrl\n        type\n        committee {\n          displayName\n          name\n          endDate\n          startDate\n        }\n      }\n      mergedProposals(where: { publishStatus: { equals: "published" } }) {\n        id\n        proposers {\n          id\n          name\n        }\n      }\n      historicalProposals(where: { publishStatus: { equals: "published" } }) {\n        id\n        meetings {\n          id\n        }\n        proposers {\n          id\n          name\n        }\n      }\n    }\n  }\n':gs,"\n  query GetProposalYears {\n    budgetYears(orderBy: [{ year: desc }]) {\n      id\n      year\n      budgetProgress\n      dataProgress\n      unfreezeProgress\n    }\n  }\n":bs,'\n  query GetPaginatedProposals(\n    $skip: Int!\n    $take: Int!\n    $orderBy: [ProposalOrderByInput!]!\n    $where: ProposalWhereInput!\n  ) {\n    proposals(\n      skip: $skip\n      take: $take\n      orderBy: $orderBy\n      where: { AND: [$where, { publishStatus: { equals: "published" } }] }\n    ) {\n      id\n      description\n      year {\n        id\n        year\n      }\n      unfreezeStatus\n      meetings {\n        id\n        type\n        committee {\n          displayName\n          name\n          endDate\n          startDate\n        }\n      }\n      reason\n      result\n      freezeAmount\n      reductionAmount\n      isTotalReduction\n      cost\n      proposalTypes\n      react_angry\n      react_disappoint\n      react_good\n      react_whatever\n      government {\n        id\n        name\n        category\n      }\n      budget {\n        id\n        budgetAmount\n      }\n      proposers {\n        id\n        name\n      }\n    }\n    proposalsCount(\n      where: { AND: [$where, { publishStatus: { equals: "published" } }] }\n    )\n  }\n':vs,"\n  mutation UPDATE_PROPOSAL_REACTS(\n    $where: ProposalWhereUniqueInput!\n    $data: ProposalUpdateInput!\n  ) {\n    updateProposal(where: $where, data: $data) {\n      id\n      react_angry\n      react_disappoint\n      react_good\n      react_whatever\n    }\n  }\n":Ps,'\n  query GetVisualizationProposals(\n    $where: ProposalWhereInput!\n    $take: Int = 100\n  ) {\n    proposals(\n      take: $take\n      orderBy: [{ id: asc }]\n      where: {\n        AND: [\n          $where\n          {\n            publishStatus: { equals: "published" }\n            mergedParentProposals: null\n            historicalParentProposals: null\n          }\n        ]\n      }\n    ) {\n      id\n      ...VisualizationProposalWithContext\n    }\n  }\n\n  fragment VisualizationProposalWithContext on Proposal {\n    ...VisualizationProposalBase\n    government {\n      name\n      category\n    }\n    year {\n      year\n    }\n  }\n\n  fragment VisualizationProposalBase on Proposal {\n    id\n    freezeAmount\n    reductionAmount\n    isTotalReduction\n    proposalTypes\n    coSigners {\n      id\n      name\n    }\n    proposers {\n      id\n      name\n      party {\n        name\n        color\n      }\n    }\n  }\n':ws};function Gs(t){return Ss[t]??{}}export{Fs as E,vt as G,is as O,as as P,Es as Q,zt as R,Ge as S,Ns as V,Rt as a,he as b,Qt as c,pt as d,_s as e,Us as f,Gs as g,we as h,_t as i,qs as j,at as k,Is as l,Ts as m,Be as n,ft as o,ge as p,ht as q,R as r,ve as s,Ds as t,Os as u,As as v};
