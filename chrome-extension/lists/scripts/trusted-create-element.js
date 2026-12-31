// Собрано программой tools/build-lists.mjs, руками не правится. Правила и функции: AdGuard, GPL-3.0 (см. ../SOURCES.md).
(() => {
function hostNames(host) {
  const parts = host.split('.');
  const names = parts.map((_, i) => parts.slice(i).join('.'));
  const endings = parts.length > 2 && parts[parts.length - 2].length <= 3 ? [1, 2] : [1]; // .ru или .co.uk
  for (const n of endings) {
    for (let i = 0; i < parts.length - n; i++) names.push(parts.slice(i, -n).join('.') + '.*');
  }
  return names;
}
function pickRules(list, url, names) {
  const picked = new Set();
  for (const name of names) for (const i of list.hosts[name] || []) picked.add(i);
  for (const { hosts, domain, path, address, rules } of list.where) {
    if (hosts && !hosts.some((h) => names.includes(h))) continue;
    if (domain && !new RegExp(domain).test(url.hostname)) continue;
    if (path && !new RegExp(path).test(url.pathname + url.search)) continue;
    if (address && !new RegExp(address).test(url.href)) continue;
    for (const i of rules) picked.add(i);
  }
  for (const name of names) for (const i of list.except[name] || []) picked.delete(i);
  return picked;
}
const url = new URL(/^https?:/.test(location.href) ? location.href : (location.ancestorOrigins && location.ancestorOrigins[0]) || 'http://none/');
const numbers = pickRules({"hosts":{"abczdrowie.pl":[0],"amazon.co.jp":[1],"amazon.co.uk":[1],"amazon.com":[1],"amazon.de":[1],"androidpolice.com":[2],"appnee.com":[3],"arkadium.com":[4],"autocentrum.pl":[0],"autokult.pl":[0],"babygaga.com":[2],"backyardboss.net":[2],"benchmark.pl":[0],"boysxclusive.com":[5],"carbuzz.com":[2],"cbr.com":[2],"cety.app":[6],"collider.com":[2],"content.st":[7],"cutnet.net":[6],"cuttlinks.com":[6],"cuttyy.com":[6],"cutyion.com":[6],"cutynow.com":[6],"darkarmy.eu.org":[8],"datanaukri.com":[9],"decrypt.day":[10],"demolandia.net":[11],"dobreprogramy.pl":[0],"dualshockers.com":[2],"dzieckopoznan.pl":[0],"embed.wcostream.com":[12],"emxaw.com":[6],"evernia.site":[6],"exe-links.com":[6],"exe-urls.com":[6],"exeygo.com":[13],"exnion.com":[6],"falpus.com":[14,15],"fandango.com":[16],"ff14angler.com":[17],"fooak.com":[14,15],"footballfancast.com":[2],"footballleagueworld.co.uk":[2],"fotoblogia.pl":[0],"gamerant.com":[2],"genialne.pl":[0],"givemesport.com":[2],"hardcoregamer.com":[2],"hentaihaven.xxx":[18],"historiapoznania.pl":[0],"hotcars.com":[2],"howtogeek.com":[2],"ijvam.com":[6],"ipolska24.pl":[0],"jastrzabpost.pl":[0],"jixo.online":[6],"kafeteria.pl":[0],"kielce112.pl":[0],"kurierostrowiecki.pl":[0],"lovelifestyle.pl":[0],"lublinnews.pl":[0],"makeuseof.com":[2],"marketing-zone.pl":[0],"moms.com":[2],"money.pl":[0],"moviemaniak.com":[9],"movieweb.com":[2],"mrgec.com":[6],"needrom.com":[19],"netflix.com":[20],"o2.pl":[0],"openlua.cloud":[21],"ostrowiec24.info":[0],"panoramaplock.pl":[0],"parenting.pl":[0],"pcformat.pl":[0],"photopea.com":[22],"pikabu.ru":[23],"pocket-lint.com":[2],"pocketnow.com":[2],"polygamia.pl":[0],"polygon.com":[2],"primevideo.com":[1],"pudelek.pl":[0],"pysznosci.pl":[0],"rootz.so":[24],"screenrant.com":[2],"sextb.cc":[25],"sextb.date":[25],"sextb.net":[25],"simpleflying.com":[2],"so-magazyn.pl":[0],"sonixgvn.net":[26],"sportpoznan.pl":[0],"staszownews.pl":[0],"telefan24.pl":[0],"tenasia.hankyung.com":[27],"thegamer.com":[2],"therichest.com":[2],"thesportster.com":[2],"thethings.com":[2],"thetravel.com":[2],"topspeed.com":[2],"u.co.uk":[28],"upfiles.app":[14,15],"vexfile.com":[29],"wirtualnemedia.pl":[0],"wouterplanet.com":[30],"wp.pl":[0],"wplatform.media":[0],"xda-developers.com":[2],"zdrowienews.pl":[0],"zone.msn.com":[4]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["head","script","","(()=>{const t={apply:(t,e,o)=>{try{const t=e;t&&\"object\"==typeof t&&t.context?.bidRequestId&&(e={})}catch(t){}return Reflect.apply(t,e,o)}};window.Object.prototype.hasOwnProperty=new Proxy(window.Object.prototype.hasOwnProperty,t)})();"],["head","script","","(()=>{let t=!1;const e=window.setTimeout,n={apply:(n,o,c)=>{try{c[0]?.toString?.().includes(\"thisArg.dispatchEvent\")&&(t=!0,e((()=>{t=!1}),50))}catch(t){}return Reflect.apply(n,o,c)}};window.setTimeout=new Proxy(window.setTimeout,n);const o=new Set([\"readystatechange\",\"load\",\"loadend\"]),c={construct:(e,n,c)=>{try{const e=n[0];if(t&&o.has(e)&&location.href.includes(\"/video/\"))return new ProgressEvent(e)}catch(t){}return Reflect.construct(e,n,c)}};window.Event=new Proxy(window.Event,c)})();"],["head","script","","(()=>{window.valstream=window.valstream||{},window.valstream.queue=window.valstream.queue||[],window.valstream.queue.push=e=>{if(\"function\"==typeof e)try{e()}catch(e){}};})();"],["body","div","class=\"adsbygoogle\" style=\"height:6px;width:1px;\""],["head","script","","document.currentScript.remove();(()=>{const e={apply:(e,o,t)=>(null===t[0]&&(t[0]={isUserSubscriber:!0}),Reflect.apply(e,o,t))},o={apply:(o,t,n)=>{const r=n[0];return\"function\"==typeof r&&r.toString().includes(\"AdBlockDetector\")&&(n[0]=()=>{}),\"function\"==typeof r&&r.toString().includes(\"Preroll Ad\")&&(n[0]=new Proxy(n[0],e)),Reflect.apply(o,t,n)}};window.Promise.prototype.then=new Proxy(window.Promise.prototype.then,o)})();"],["head","script","","(function(){var f=window.fetch;if(typeof f=='function'){window.fetch=function(i){try{var u=typeof i=='string'?i:(i&&i.url)||'';if(u.indexOf('magsrv.com/ad-provider.js')>-1||u.indexOf('magsrv.com/px.gif')>-1||u.indexOf('pemsrv.com/ad-provider.js')>-1){return Promise.resolve(new Response('',{status:200}))}}catch(e){}return f.apply(this,arguments)}}try{var p=window.AdProvider||(window.AdProvider=[]);if(Object.prototype.toString.call(p)=='[object Array]'){p[Symbol.toStringTag]='Object'}}catch(e){}var a=Node.prototype.appendChild;Node.prototype.appendChild=function(n){try{if(n&&n.nodeType==1&&n.style&&n.style.position=='absolute'&&n.style.left=='-9999px'&&n.style.top=='-9999px'&&typeof n.className=='string'&&n.className&&(n.className.indexOf('ads')>-1||n.className.indexOf('ad-')>-1||n.className.indexOf('banner')>-1)){n.className=''}}catch(e){}return a.apply(this,arguments)}})()"],["head","script","","(()=>{const o=!1,t=Reflect.apply,e=Object.hasOwn,r=Array.isArray,n=Promise.prototype.then,l=Boolean,i=JSON.stringify,s=new Proxy(l,{apply:(o,e,r)=>(!0===r[0]&&(r[0]=!1),t(o,e,r))});window.Promise.prototype.then=new Proxy(n,{apply:(o,e,r)=>(r[0]===l&&(r[0]=s),t(o,e,r))}),window.JSON.stringify=new Proxy(i,{apply:(n,l,i)=>{try{const o=i[0];null!==o&&\"object\"==typeof o&&!r(o)&&e(o,\"blocked\")&&e(o,\"failed_hosts\")&&(i[0]={...o,blocked:!1,path:\"clean\",dom_hits:0,dom_control_blocked:!1,target_hits:0,target_timeouts:0,control_hits:0,control_timeouts:0,network_control_blocked:!1,forged_hits:0,forgery_voided:!1,tamper:\"\",failed_hosts:\"\"})}catch(t){o}return t(n,l,i)}})})();"],["head","script","","Object.defineProperty(window,Symbol.for(\"sb.blockcheck\"),{value:()=>Promise.resolve(\"\")});"],["head","script","","(()=>{const e=['.text-center > .space-y-3 >button[class*=\"hover:bg-zinc-200\"]','.text-center > .space-y-3 > button[class*=\"rounded-xl transition-all\"]'],t=()=>!0;let n,c=null,i=!1;const d=()=>{c=null,i=!1,Object.getOwnPropertyDescriptor(document,\"hidden\")?.get===t&&(n?Object.defineProperty(document,\"hidden\",n):Reflect.deleteProperty(document,\"hidden\"),document.hidden||(document.dispatchEvent(new Event(\"visibilitychange\")),window.dispatchEvent(new Event(\"focus\"))))};document.addEventListener(\"click\",o=>{if(!o.isTrusted)return;const r=o.target?.closest?o.target:o.target?.parentElement;e.some(e=>r?.closest(e))&&(()=>{null!==c&&clearTimeout(c);let e=!1;if(!i){if(n=Object.getOwnPropertyDescriptor(document,\"hidden\"),!Reflect.defineProperty(document,\"hidden\",{configurable:!0,get:t}))return;i=!0,e=!0}c=setTimeout(d,16e3),e&&queueMicrotask(()=>{Object.getOwnPropertyDescriptor(document,\"hidden\")?.get===t&&document.dispatchEvent(new Event(\"visibilitychange\"))})})()},!0)})();"],["body","div","id=\"hustle_optin_adBlock_detector\""],["head","script","","(function(){if(window.top!==window)return;var K=false,L=null;function M(){if(K)return;if(!document.querySelector('.download-btn')&&!document.querySelector('.download-dialog'))return;K=true;if(L){L.disconnect();L=null}B()}function B(){var A=Element.prototype.getAttribute,Q=Element.prototype.querySelector,S=window.getComputedStyle,H=null;function J(){if(!H)H=document.createElement('iframe');return H}function I(e){return e&&e.tagName==='INS'&&e.classList&&e.classList.contains('adsbygoogle')&&(e.hasAttribute('data-ad-client')||e.hasAttribute('data-ad-slot'))}Element.prototype.getAttribute=function(n){var v=A.apply(this,arguments);if(I(this)){if(n==='data-ad-status')return 'filled';if(n==='data-adsbygoogle-status')return 'done'}else if(this.tagName==='INS'&&this.classList&&this.classList.contains('adsbygoogle')){if(n==='data-ad-status')return null;if(n==='data-adsbygoogle-status')return 'done'}if(this.tagName==='CENTER'&&typeof v==='string'&&v.indexOf('none')!==-1){return v.replace(/none/g,'block')}return v};Element.prototype.querySelector=function(s){if(s==='iframe'&&I(this)){return Q.apply(this,arguments)||J()}return Q.apply(this,arguments)};window.getComputedStyle=function(e,p){var s=S.apply(window,arguments);if(!e||e.nodeType!==1)return s;if(e.id!=='aswift_5_host'&&!(e.closest&&e.closest('#aswift_5_host')))return s;var r=e.closest?e.closest('#aswift_5_host'):null,k=r?parseInt(r.style.left,10):0,z=(0.5+Math.abs(k)%40/100).toFixed(2),b=1+Math.abs(k)%3;return new Proxy(s,{get:function(t,n){if(n==='clipPath')return 'circle(0px at 50% 50%)';if(n==='left')return e.style.left||t.left;if(n==='position')return 'static';if(n==='transform')return 'none';if(n==='display')return 'block';if(n==='zoom')return e.style.zoom||z;if(n==='filter')return e.style.filter||('blur('+b+'px)');var v=t[n];return typeof v==='function'?v.bind(t):v}})};function F(){if(document.getElementById('__ddgAd'))return;var i=document.createElement('ins');i.id='__ddgAd';i.className='adsbygoogle';i.setAttribute('data-ad-client','ca-pub-7963386435348203');i.setAttribute('data-ad-slot','0');i.setAttribute('data-adsbygoogle-status','done');i.setAttribute('data-ad-status','filled');i.style.cssText='display:none';(document.body||document.documentElement).appendChild(i)}if(document.body)F();else document.addEventListener('DOMContentLoaded',F)}document.addEventListener('DOMContentLoaded',M);M();if(!K&&window.MutationObserver){L=new MutationObserver(M);L.observe(document.documentElement||document,{childList:true,subtree:true})}})()"],["ins.adsbygoogle","div"],["head","script","","(()=>{if(!location.href.includes(\"://embed.wcostream.com/inc/embed/index.php?file=\"))return;const t=\"clear\",e=window.location.search,n=()=>{const t=new Uint8Array(16);return(window.crypto||window.msCrypto).getRandomValues(t),Array.from(t).map((t=>t.toString(16).padStart(2,\"0\"))).join(\"\")},a=new URLSearchParams(e).get(\"pid\")||\"\";if(!a)return;const o=\"valid_nonces\",c=(t,e)=>{try{const n=JSON.parse(localStorage.getItem(o))||{};n[t]={nonce:e,timestamp:Date.now()},localStorage.setItem(o,JSON.stringify(n))}catch(t){}};let r=(t=>{try{const e=JSON.parse(localStorage.getItem(o))||{},n=Date.now();let a=!1;return Object.keys(e).forEach((t=>{n-e[t].timestamp>72e5&&(delete e[t],a=!0)})),a&&localStorage.setItem(o,JSON.stringify(e)),e[t]?e[t].nonce:null}catch(t){return null}})(a)||n();const i=JSON.stringify({nonce:r,status:t,id:a}),s=async(e,o)=>{try{if(!(await fetch(\"/ad-verify\",{method:\"POST\",body:e,keepalive:!0,headers:{\"Content-Type\":\"application/json\"}})).ok){const e=n(),o=JSON.stringify({nonce:e,status:t,id:a});return await s(o,e)}c(a,o),r=o,setTimeout(d,11e3)}catch(t){}},l=t=>`/inc/embed/video-js.php${e}&n=${t}`,d=()=>{const t=l(r);location.replace(t)};setTimeout((async()=>{if((await(async()=>{const t=await fetch(l(r));return await t.text()})()).includes('content=\"Adblock users'))await s(i,r);else{c(a,r);const t=l(r);location.replace(t)}}),10)})();"],["head","script","","(()=>{try{const f={detectAdblock:()=>Promise.resolve(false)},a=x=>{if(x&&(typeof x===\"object\"||typeof x===\"function\")){try{x.detectAdblock=f.detectAdblock;return x}catch(e){}}return f},k=x=>typeof x?.detectAdblock===\"function\";let v=k(window.vhit)?a(window.vhit):null;Object.defineProperty(window,\"vhit\",{configurable:true,get(){return v||f},set(x){v=k(x)?a(x):f}})}catch(e){}})();"],["head","script","","(()=>{const t=/free-download-form|'\\),_0x|\\)\\]\\(function\\(_0x|=>\\{return/,e={apply:(t,e,o)=>{const n=o[0];\"boolean\"==typeof n&&!0===n&&(o[0]=!1),setTimeout((()=>Reflect.apply(t,e,o)),2e3)}},o={apply:(o,n,r)=>{const i=r[0];return\"function\"==typeof i&&t.test(i.toString())&&(r[0]=new Proxy(r[0],e)),Reflect.apply(o,n,r)}};window.Promise.prototype.then=new Proxy(window.Promise.prototype.then,o);const n=async t=>{t.preventDefault();const e=t.currentTarget;\"function\"==typeof window.vhit?.report&&await window.vhit.report(),e.form.requestSubmit(e)};window.addEventListener(\"load\",(()=>{const t=document.querySelector(\"form#go-link button#link-button\");if(t){const e=t.cloneNode(!0);t.parentNode.replaceChild(e,t),e.removeAttribute(\"disabled\"),e.addEventListener(\"click\",n)}}))})();"],["head","script","","(()=>{const t={apply:(t,o,e)=>{try{const t=e[0];t&&\"object\"==typeof t&&Object.prototype.hasOwnProperty.call(t,\"failed_hosts\")&&Object.prototype.hasOwnProperty.call(t,\"blocked\")&&(t.failed_hosts=\"\",t.blocked=!1)}catch(t){}return Reflect.apply(t,o,e)}};window.JSON.stringify=new Proxy(window.JSON.stringify,t)})();"],["head","script","","(()=>{if(window!==window.top)return;const e=[1e3,3e3,5e3,8e3,12e3,16e3,2e4,25e3,3e4,35e3,4e4,45e3],t=e=>new Promise(t=>window.setTimeout(t,e)),n=e=>Array.isArray(e)?e[0]:e,r=e=>{if(\"string\"!=typeof e)return null;const t=e.indexOf(\"{\"),n=e.indexOf(\"[\"),r=-1!==t&&-1!==n?Math.min(t,n):Math.max(t,n);if(-1===r)return null;const s=Math.max(e.lastIndexOf(\"}\"),e.lastIndexOf(\"]\"));if(s<r)return null;try{return{prefix:e.slice(0,r),suffix:e.slice(s+1),value:JSON.parse(e.slice(r,s+1))}}catch{return null}},s=e=>e.prefix+JSON.stringify(e.value)+e.suffix,a=(e,t)=>{const n=new URLSearchParams;for(const[e,r]of Object.entries(t))null!=r&&n.set(e,String(r));const r=new URLSearchParams;return r.set(\"contentType\",e||\"application/x-vudu-url-note\"),r.set(\"query\",n.toString()),r.toString()},o=(e,t)=>e>=200&&e<300&&(!t||\"object\"!=typeof t||\"error\"!==n(t._type)),i=e=>e&&\"object\"==typeof e&&/too soon to stop/i.test(String(n(e.text)||\"\")),c=window.XMLHttpRequest,l=c.prototype,d=l.open,p=l.send,u=Object.getOwnPropertyDescriptor(l,\"responseText\");if(!u?.get)return;const f=u.get,y=new WeakSet,h=new WeakMap,S=new WeakMap,g=(e,t,n,s,i)=>new Promise(l=>{const u={_type:s,accountId:i.accountId,advertContentId:i.advertContentId,advertStreamingSessionId:i.advertStreamingSessionId,claimedAppId:n.claimedAppId||\"winWeb\",contentEncoding:n.contentEncoding||\"gzip\",format:n.format||\"application/json\",noCache:n.noCache||\"true\",sessionKey:n.sessionKey};\"advertStreamingSessionStop\"===s&&(u.playbackSeconds=\"0\");const h=new c;y.add(h),Reflect.apply(d,h,[\"POST\",e,!0]),h.setRequestHeader(\"Content-Type\",\"application/x-www-form-urlencoded;charset=UTF-8\"),h.onreadystatechange=()=>{if(h.readyState!==c.DONE)return;let e=\"\";try{e=Reflect.apply(f,h,[])}catch{}const t=r(e)?.value??e;l({success:o(h.status,t),response:t})},h.onerror=()=>l({success:!1,response:null}),Reflect.apply(p,h,[a(t,u)])}),m=e=>{Object.prototype.hasOwnProperty.call(e,\"midRollSpotSecond\")&&(e.midRollSpotSecond=[])},w=async(e,r,s,a)=>{const o={accountId:n(s.accountId)||r.accountId,advertContentId:n(s.advertContentId),advertStreamingSessionId:n(s.advertStreamingSessionId)};if(!(await g(e.url,e.parsedRequest.contentType,r,\"advertStreamingSessionStart\",o)).success)return!1;const c=performance.now();for(const n of a){const s=n-(performance.now()-c);s>0&&await t(s);const a=await g(e.url,e.parsedRequest.contentType,r,\"advertStreamingSessionStop\",o);if(a.success)return!0;if(!i(a.response))return!1}return!1},R=async(t,a)=>{const o=(e=>{const t=r(e);if(!t||\"advertContentResponse\"!==n(t.value?._type))return null;const s=n(t.value.advertContent);if(!s)return null;const a=n(s.advertStreamingSessions);return{parsed:t,advertContent:s,prerolls:(Array.isArray(a?.advertStreamingSession)?a.advertStreamingSession:[]).filter(e=>\"preRoll\"===n(e.advertType))}})(a);if(!o)return a;const{parsed:i,advertContent:c,prerolls:l}=o,d=t.parsedRequest.query;if(0===l.length||!d.sessionKey)return m(c),s(i);const p=(t=>{const r=new Set(e);for(const e of t){const t=Number(n(n(e.advert)?.lengthSeconds));Number.isFinite(t)&&t>0&&(r.add(Math.max(1e3,1e3*(t-1))),r.add(1e3*t),r.add(1e3*(t+2)))}return[...r].sort((e,t)=>e-t)})(l);for(const e of l)if(!await w(t,d,e,p))return m(c),s(i);return delete c.advertStreamingSessions,m(c),s(i)};l.open=function(e,t,...n){return y.has(this)||h.set(this,{url:t,parsedRequest:null,holding:!1,released:!1}),Reflect.apply(d,this,[e,t,...n])},l.send=function(e){if(y.has(this))return Reflect.apply(p,this,[e]);const t=h.get(this)??{url:\"\",holding:!1,released:!1},n=(e=>{if(\"string\"!=typeof e)return null;try{const t=new URLSearchParams(e),n=t.get(\"query\");return n?{contentType:t.get(\"contentType\"),query:Object.fromEntries(new URLSearchParams(n))}:null}catch{return null}})(e);if(t.parsedRequest=n,\"advertContentRequest\"===n?.query?._type){const e=this.onreadystatechange;\"function\"==typeof e&&(this.onreadystatechange=n=>{if(this.readyState!==c.DONE)return Reflect.apply(e,this,[n]);if(t.released||t.holding)return;let r;t.holding=!0;try{r=Reflect.apply(f,this,[])}catch{return t.released=!0,Reflect.apply(e,this,[n])}R(t,r).then(r=>{S.set(this,r),t.released=!0,t.holding=!1,Reflect.apply(e,this,[n])}).catch(()=>{S.delete(this),t.released=!0,t.holding=!1,Reflect.apply(e,this,[n])})}),h.set(this,t)}return Reflect.apply(p,this,[e])},Object.defineProperty(l,\"responseText\",{configurable:u.configurable,enumerable:u.enumerable,get(){return y.has(this)?Reflect.apply(f,this,[]):S.has(this)?S.get(this):Reflect.apply(f,this,[])},set:u.set})})();"],["body","div","id=\"aswift_0\""],[".related-reading-wrap ins[data-revive-zoneid]","div"],["ins.adsbygoogle","div","style=\"height:1px\""],["head","script","","(()=>{const replaceMap={adBreaks:[],adState:null,currentAdBreak:\"undefined\"};Object.defineProperty=new Proxy(Object.defineProperty,{apply:(target,thisArg,ArgsList)=>{const original=Reflect.apply(target,thisArg,ArgsList);if(\"getAdBreaks\"===ArgsList[1]||\"getAdsDisplayStringParams\"===ArgsList[1]||\"_refreshAds\"===ArgsList[1])return original[ArgsList[1]]=function(){};if(\"adBreaks\"===ArgsList[1]||\"currentAdBreak\"===ArgsList[1]||void 0!==original.adBreaks){for(var[key,value]of Object.entries(original))void 0!==replaceMap[key]&&\"undefined\"!==replaceMap[key]?original[key]=replaceMap[key]:void 0!==replaceMap[key]&&\"undefined\"===replaceMap[key]&&(original[key]=void 0);return original}return original}})})();"],["head","script","","(()=>{const e=()=>({}),r=[{requiredProperties:[\"reason\",\"verdict\",\"url\"],modify:e},{requiredProperties:[\"baitCount\",\"blocked\"],modify:e},{requiredProperties:[\"blockedCount\",\"results\"],modify:e},{requiredProperties:[\"baits\",\"conclusive\"],modify:e},{requiredProperties:[\"blocked\",\"hosts\"],modify:e}],t=e=>{try{const t=r.find(({requiredProperties:r})=>((e,r)=>null!==e&&(\"object\"==typeof e||\"function\"==typeof e)&&r.length>0&&r.every(r=>Object.hasOwn(e,r)))(e,r));return t?t.modify(e):e}catch(r){return e}},o=e=>e.map(t),i={apply:(e,r,t)=>{let i=!1;try{const e=t[0],r=Array.isArray(e)?e.length:0;i=r>5&&r<10}catch(e){}const n=Reflect.apply(e,r,t);if(!i)return n;try{return n.then(o)}catch(e){return n}}};window.Promise.all=new Proxy(window.Promise.all,i)})();"],["head","script","","(()=>{const e=new Event(\"resize\"),t=()=>{const t=document.querySelector(\".flexrow.app > div\");if(!(()=>{if(!localStorage._ppp)return!1;try{return void 0!==JSON.parse(localStorage._ppp)?.[\"0_uid\"]}catch{return!1}})()&&t)try{const i=Object.getOwnPropertyDescriptor(window,\"innerWidth\").get,n=Object.getOwnPropertyDescriptor(window,\"innerHeight\").get,o=i.call(window),r=n.call(window);if(t.clientWidth<o){const e=o-t.clientWidth;Object.defineProperty(window,\"innerWidth\",{configurable:!0,get:()=>i.call(window)+e})}if(t.clientHeight<r){const e=r-t.clientHeight;Object.defineProperty(window,\"innerHeight\",{configurable:!0,get:()=>n.call(window)+e})}window.dispatchEvent(e)}catch(e){console.error(\"Failed to override window size:\",e)}};\"complete\"===document.readyState?t():window.addEventListener(\"load\",t)})();"],["head","script","","(function(){var A='article.story';function c(a){try{if(a.dataset.authorId==='9'&&a.dataset.textLength==='2')return!0;if(a.querySelector('.story__placeholder,.ya-advert-2,[id^=adfox]'))return!0;if(a.querySelector(':scope > .story__main > header.story__content-wrapper'))return!0;if(!a.querySelector('a[href],img,video,iframe')&&!(a.innerText||'').trim())return!0}catch(e){}return!1}function d(l){var p=l.split('.'),n=p[0],t='',i,v;if(p.length<2)return'';if(n&&(/[^A-Za-z0-9]/.test(n)||!/[A-Za-z]/.test(n.charAt(0))))return'';for(i=1;i<p.length;i++){v=p[i];if(!v||/[^A-Za-z0-9_-]/.test(v))return'';if(!t)t=v;else if(t!==v)return''}if(p.length===2&&n)return'';return t}function g(l){var p=l.split('.'),n=p[0],t='',i,v;if(p.length<3)return'';if(n&&(/[^A-Za-z0-9]/.test(n)||!/[A-Za-z]/.test(n.charAt(0))))return'';for(i=1;i<p.length;i++){v=p[i];if(!v||/[^A-Za-z0-9_-]/.test(v))return'';if(!t)t=v;else if(t!==v)return''}return t}function h(){var a=[],b=[],i,j,r,s,u,l,t,cs;for(i=0;i<document.styleSheets.length;i++){try{r=document.styleSheets[i].cssRules}catch(e){continue}if(!r)continue;for(j=0;j<r.length;j++){s=r[j];u=s.style;l=s.selectorText||'';if(!u||!l)continue;t=d(l);if(!t)continue;cs=s.cssText||'';if(/min-height: *calc[(][0-9]+px[)]/.test(cs))b.push(t);if(/display: *block/.test(cs)&&(/all: *unset/.test(cs)||cs.split('unset').length>20))a.push(t)}}return{a:a,b:b}}var C=null;function u(b){var m=b.querySelectorAll('a[href],img,svg,video,iframe,audio,picture,canvas,object,embed,button,input,select,textarea,form'),i,e;for(i=0;i<m.length;i++){e=m[i];if(e.closest('[hidden]'))continue;if(e.style&&e.style.display==='none')continue;if(e.checkVisibility&&!e.checkVisibility())continue;return!0}var w=document.createTreeWalker(b,4,null,!1),n,p;while((n=w.nextNode())){if((n.nodeValue||'').trim()){p=n.parentNode;if(p&&['SCRIPT','STYLE','NOSCRIPT','TEMPLATE'].indexOf(p.nodeName)<0&&!(p.closest&&p.closest('[hidden]')))return!0}}return!1}function w(){var x=h();if(x.a.length||x.b.length)C=x;var o=C||x;o.b.forEach(function(n){document.querySelectorAll('.'+n).forEach(function(e){e.classList.remove(n)})});o.a.forEach(function(n){document.querySelectorAll('.'+n).forEach(function(e){var t=e.closest(A);if(t&&c(t))t.remove();else e.remove()})});document.querySelectorAll(A).forEach(function(e){if(c(e))e.remove()});document.querySelectorAll('header.story__header').forEach(function(e){if(!e.querySelector('a')){var t=e.closest(A);if(t&&c(t))t.remove();else e.remove()}});var B='header.story__header,div.story,div.story__user,div.story__content,div.story__content-wrapper';['.c-page-story__bf-comments','.page-story__wrapper'].forEach(function(sel){document.querySelectorAll(sel).forEach(function(p){Array.prototype.slice.call(p.children).forEach(function(e){if(!e.matches(B))return;if(e.querySelector('a[href],img,video,iframe'))return;if((e.textContent||'').trim())return;e.remove()})})});document.querySelectorAll('.sidebar__inner > .sidebar-block').forEach(function(e){if(u(e))return;e.remove()});document.querySelectorAll('style').forEach(function(e){var t=e.textContent||'',bad=/a-blink-light|grid-template-areas|all: *unset|min-height: *calc[(][0-9]+px[)]/.test(t),rs,i;if(!bad&&e.sheet){try{rs=e.sheet.cssRules;for(i=0;i<rs.length;i++){if(g(rs[i].selectorText||'')&&/min-height/.test(rs[i].cssText||'')){bad=1;break}}}catch(x){}}if(bad)e.remove()});document.querySelectorAll('.sidebar__inner *').forEach(function(e){if(e.style&&e.style.gridArea)e.style.removeProperty('grid-area')})}var T;function q(){clearTimeout(T);T=setTimeout(w,50)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',q);new MutationObserver(q).observe(document.documentElement,{childList:!0,subtree:!0});q()})()"],["body","div","id=\"rootz-ad\""],["head","script","","(function(){var K=Object.keys,D=Object.defineProperty,S=Symbol.for('sxab2');if(window[S])return;D(window,S,{value:1});function F(k){return k.indexOf('__sxf')===0&&k.length===13&&!/[^0-9a-f]/.test(k.slice(5))}Object.keys=function(o){if(o===window){try{var a=K(window);for(var i=0;i<a.length;i++){if(F(a[i])&&window[a[i]]!==true)D(window,a[i],{value:true,writable:true,enumerable:true,configurable:true})}}catch(e){}}return K(o)};var R=/adsbygoogle|pagead|doubleclick|realsrv|popup[.]js|uldcbkdl/i,H='';function N(){if(H)return H;try{var t=document.querySelector('script[data-spots], script[data-spot]');H=t?new URL(t.src,location.href).host:''}catch(e){}return H}window.addEventListener('error',function(e){var t=e.target;if(!t||t.tagName!=='SCRIPT')return;var s=t.src||'';if(t.hasAttribute('data-spots')||t.hasAttribute('data-spot')||t.hasAttribute('data-ad')||R.test(s)||(N()&&s.indexOf(N())!==-1))e.stopImmediatePropagation()},true);function M(el){if(!el)return;if(el.nodeType===1&&el.tagName==='SCRIPT'&&(el.hasAttribute('data-spots')||el.hasAttribute('data-spot')||el.hasAttribute('data-ad'))){if(el.type!=='text/plain')el.type='text/plain'}if(el.querySelectorAll){var a=el.querySelectorAll('script[data-spots], script[data-spot], script[data-ad]');for(var i=0;i<a.length;i++){if(a[i].type!=='text/plain')a[i].type='text/plain'}}}try{new MutationObserver(function(m){for(var i=0;i<m.length;i++){var n=m[i].addedNodes;for(var j=0;j<n.length;j++)M(n[j])}}).observe(document,{childList:true,subtree:true})}catch(e){}if(window.performance&&performance.getEntriesByType){var G=performance.getEntriesByType.bind(performance);performance.getEntriesByType=function(t){var o=G(t);if(t!=='resource'||!document.querySelectorAll)return o;var r=Array.prototype.slice.call(o||[]),s={},i;for(i=0;i<r.length;i++)s[r[i].name]=1;var a=document.querySelectorAll('script[data-spots], script[data-spot], script[data-ad]');for(i=0;i<a.length;i++){var u=a[i].src;if(u&&!s[u]){s[u]=1;r.push({name:u})}}return r}}function B(){var b='https://uldcbkdl.xyz/';try{var p=document.querySelector('script[data-ad]'),u=p&&p.getAttribute('data-url')||'',i=u.indexOf('/api/');if(i>0){var a=document.createElement('a');a.href=u.slice(0,i)+'/';if(a.href)b=a.href}}catch(e){}return b}function E(){var w=[['rASlPE7','490157'],['9PhUWU7','346733'],['rv2Pngd','346729']],h={},all=document.getElementsByTagName('script'),i,j,s;for(i=0;i<all.length;i++){s=all[i].src||'';for(j=0;j<w.length;j++){if(s.indexOf('/'+w[j][0]+'.js')!==-1)h[w[j][0]]=1}}var r=document.body||document.documentElement;if(!r)return;var b=B();for(j=0;j<w.length;j++){if(h[w[j][0]])continue;var e=document.createElement('script');e.type='text/plain';e.setAttribute('data-spots',w[j][1]);e.src=b+w[j][0]+'.js';r.appendChild(e)}}function L(){E();M(document);var all=document.getElementsByTagName('script'),q=null;for(var k=0;k<all.length;k++){if((all[k].src||'').indexOf('sextb.js')!==-1){q=all[k];break}}var a=document.querySelectorAll('script[data-spots], script[data-spot]');for(var i=0;i<a.length;i++){if(!q||(q.compareDocumentPosition(a[i])&4))a[i].dispatchEvent(new Event('load'))}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',L);else L()})()"],["body","div","id=\"kCBERyZsGSmi\""],["head","link","rel=\"stylesheet\" https://hkstatic.hankyung.com/css/rel/tenasia/w/common.css\""],["head","script","","(()=>{const t={apply:(t,e,r)=>{try{const t=r[0];t?.length>0&&\"string\"==typeof t&&t?.includes?.('\"ad_block\":true')&&(r[0]=t.replace('\"ad_block\":true','\"ad_block\":false'))}catch(t){}return Reflect.apply(t,e,r)}};window.Array.prototype.push=new Proxy(window.Array.prototype.push,t)})();"],["head","script","","(()=>{const R=/https:\\/\\/vexfile\\.com\\/download\\/[A-Za-z0-9_-]+\\/[A-Za-z0-9_-]+/,M=\"You must visit the pre-download page (click) and complete the CAPTCHA to access the download.\";let u=null,k=0,b=null,m=null;const g=()=>{const s=document.querySelectorAll(\"script:not([src])\");for(const x of s){const q=x.textContent.match(R);if(q)return q[0]}return null},a=()=>{if(!b)return;if(k&&u){b.href=u;b.classList.remove(\"dl-locked\");b.style.opacity=\"1\";b.style.cursor=\"pointer\";if(m)m.style.display=\"none\"}else{b.removeAttribute(\"href\");b.classList.add(\"dl-locked\");b.style.opacity=\".5\";b.style.cursor=\"not-allowed\"}},h=()=>{if(!m)return;m.textContent=M;m.style.display=\"block\";m.scrollIntoView({block:\"center\",behavior:\"smooth\"})},c=()=>{const t=document.querySelector(\".container_theme\");if(!t||t.querySelector(\".dl-bypass\"))return;b=document.createElement(\"a\");b.className=\"btn-download dl-bypass\";const s=document.createElement(\"span\");s.style.cssText=\"position:relative;z-index:0\";s.textContent=\"Download a file\";b.appendChild(s);b.style.cssText=\"margin:0 auto;padding:16px 30px;border-radius:15px;display:table;overflow:hidden;background:linear-gradient(135deg,rgba(165,32,228,1) 0%,rgba(0,224,184,1) 100%);font-size:18px;font-weight:500;font-family:Poppins;color:rgb(255,255,255);position:relative;border:none;transition:.4s linear;-webkit-transition:.4s linear;margin-top:10px;margin-bottom:10px;min-width:270px;text-align:center;\";b.addEventListener(\"click\",e=>{if(!k||!u){e.preventDefault();h()}});m=document.createElement(\"div\");m.className=\"dl-msg\";m.style.cssText=\"display:none;margin:10px auto;padding:10px;border:1px solid rgb(255,107,107);border-radius:8px;color:rgb(255,107,107);background:rgba(255,107,107,.1);font-size:14px;text-align:center;\";t.prepend(b);t.insertBefore(m,b.nextSibling);a()},d=()=>{if(k)return;const z=g();if(!z)return;k=1;u=z;a()},f=window.fetch,j=()=>{const z=g();if(z){u=z;document.querySelectorAll(\"a.offer-link\").forEach(e=>{e.href=z})}c()};window.fetch=function(){const p=f.apply(this,arguments);try{const x=typeof arguments[0]===\"string\"?arguments[0]:(arguments[0]&&arguments[0].url)||\"\";if(x.indexOf(\"/verify-cf-captcha\")!==-1){p.then(r=>r.clone().json()).then(v=>{if(v&&v.success)d()}).catch(()=>{})}}catch(e){}return p};new MutationObserver(j).observe(document.documentElement,{childList:true,subtree:true});document.addEventListener(\"DOMContentLoaded\",j);j()})();"],["body","div","id=\"admobi\""]];
const run = function trustedCreateElement(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function trustedCreateElement(source, parentSelector, tagName) {
    var attributePairs = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "";
    var textContent = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : "";
    var cleanupDelayMs = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : NaN;
    if (!parentSelector || !tagName) {
      return;
    }
    var IFRAME_WINDOW_NAME = "trusted-create-element-window";
    if (window.name === IFRAME_WINDOW_NAME) {
      return;
    }
    var logError = function logError(prefix, error) {
      logMessage(source, `${prefix} due to ${getErrorMessage(error)}`);
    };
    var trustedTypesApi = getTrustedTypesApi(source);
    var element;
    try {
      element = document.createElement(tagName);
      if (tagName.toLowerCase() === "script" && textContent) {
        element.textContent = trustedTypesApi.createScript(textContent);
      } else {
        element.textContent = textContent;
      }
    } catch (e) {
      logError(`Cannot create element with tag name '${tagName}'`, e);
      return;
    }
    var attributes = [];
    try {
      attributes = parseAttributePairs(attributePairs);
    } catch (e) {
      logError(`Cannot parse attributePairs param: '${attributePairs}'`, e);
      return;
    }
    attributes.forEach((function(attr) {
      try {
        var trustedValue = trustedTypesApi.convertAttributeToTrusted(tagName, attr.name, attr.value);
        element.setAttribute(attr.name, trustedValue);
      } catch (e) {
        logError(`Cannot set attribute '${attr.name}' with value '${attr.value}'`, e);
      }
    }));
    var timerId;
    var elementCreated = false;
    var elementRemoved = false;
    var findParentAndAppendEl = function findParentAndAppendEl(parentElSelector, el, removeElDelayMs) {
      var parentEl;
      try {
        parentEl = document.querySelector(parentElSelector);
      } catch (e) {
        logError(`Cannot find parent element by selector '${parentElSelector}'`, e);
        return false;
      }
      if (!parentEl) {
        logMessage(source, `No parent element found by selector: '${parentElSelector}'`);
        return false;
      }
      try {
        if (!parentEl.contains(el)) {
          parentEl.append(el);
        }
        if (el instanceof HTMLIFrameElement && el.contentWindow) {
          el.contentWindow.name = IFRAME_WINDOW_NAME;
        }
        elementCreated = true;
        hit(source);
      } catch (e) {
        logError(`Cannot append child to parent by selector '${parentElSelector}'`, e);
        return false;
      }
      if (!nativeIsNaN(removeElDelayMs)) {
        timerId = setTimeout((function() {
          el.remove();
          elementRemoved = true;
          clearTimeout(timerId);
        }), removeElDelayMs);
      }
      return true;
    };
    if (!findParentAndAppendEl(parentSelector, element, cleanupDelayMs)) {
      observeDocumentWithTimeout((function(mutations, observer) {
        if (elementRemoved || elementCreated || findParentAndAppendEl(parentSelector, element, cleanupDelayMs)) {
          observer.disconnect();
        }
      }));
    }
  }
  function hit(e) {
    if (e.verbose) {
      try {
        var n = console.trace.bind(console), i = "[AdGuard] ";
        "corelibs" === e.engine ? i += e.ruleText : (e.domainName && (i += `${e.domainName}`), 
        e.args ? i += `#%#//scriptlet('${e.name}', '${e.args.join("', '")}')` : i += `#%#//scriptlet('${e.name}')`), 
        n && n(i);
      } catch (e) {}
      "function" == typeof window.__debug && window.__debug(e);
    }
  }
  function logMessage(e, o) {
    var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], a = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3], {name: n, verbose: g} = e;
    if (r || g) {
      var i = console.log;
      a ? i(`${n}: ${o}`) : Array.isArray(o) ? i(`${n}:`, ...o) : i(`${n}:`, o);
    }
  }
  function observeDocumentWithTimeout(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
      subtree: true,
      childList: true
    }, n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4, o = new MutationObserver((function(n, o) {
      o.disconnect(), e(n, o), o.observe(document.documentElement, t);
    }));
    o.observe(document.documentElement, t), "number" == typeof n && setTimeout((function() {
      return o.disconnect();
    }), n);
  }
  function nativeIsNaN(N) {
    return (Number.isNaN || window.isNaN)(N);
  }
  function parseAttributePairs(e) {
    if (!e) return [];
    for (var r = [], t = 0; t < e.length; t += 1) {
      for (var i = "", n = ""; t < e.length && "=" !== e[t] && " " !== e[t]; ) i += e[t], 
      t += 1;
      if (t < e.length && "=" === e[t]) {
        var o = null;
        if ("'" !== e[t += 1] && '"' !== e[t]) throw new Error(`Attribute value should be quoted: "${e.slice(t)}"`);
        for (o = e[t], t += 1; t < e.length; t += 1) if (e[t] === o) {
          if ("\\" !== e[t - 1]) {
            t += 1, o = null;
            break;
          }
          n = `${n.slice(0, -1)}${o}`;
        } else n += e[t];
        if (null !== o) throw new Error(`Unbalanced quote for attribute value: '${e}'`);
      }
      if (i = i.trim(), n = n.trim(), !i) {
        if (!n) continue;
        throw new Error(`Attribute name before '=' should be specified: '${e}'`);
      }
      if (r.push({
        name: i,
        value: n
      }), e[t] && " " !== e[t]) throw new Error(`No space before attribute: '${e.slice(t)}'`);
    }
    return r;
  }
  function getErrorMessage(e) {
    var r;
    if ("object" == typeof (r = e) && null !== r && "message" in r && "string" == typeof r.message) return e.message;
    try {
      return new Error(JSON.stringify(e)).message;
    } catch (r) {
      return new Error(String(e)).message;
    }
  }
  function getTrustedTypesApi(t) {
    var r, e = null == t || null === (r = t.api) || void 0 === r ? void 0 : r.policy;
    if (e) return e;
    var n = "AGPolicy", i = window.trustedTypes, u = !!i, c = {
      HTML: "TrustedHTML",
      Script: "TrustedScript",
      ScriptURL: "TrustedScriptURL"
    };
    if (!u) return {
      name: n,
      isSupported: u,
      TrustedType: c,
      createHTML: function createHTML(t) {
        return t;
      },
      createScript: function createScript(t) {
        return t;
      },
      createScriptURL: function createScriptURL(t) {
        return t;
      },
      create: function create(t, r) {
        return r;
      },
      getAttributeType: function getAttributeType() {
        return null;
      },
      convertAttributeToTrusted: function convertAttributeToTrusted(t, r, e) {
        return e;
      },
      getPropertyType: function getPropertyType() {
        return null;
      },
      convertPropertyToTrusted: function convertPropertyToTrusted(t, r, e) {
        return e;
      },
      isHTML: function isHTML() {
        return false;
      },
      isScript: function isScript() {
        return false;
      },
      isScriptURL: function isScriptURL() {
        return false;
      }
    };
    var o = i.createPolicy(n, {
      createHTML: function createHTML(t) {
        return t;
      },
      createScript: function createScript(t) {
        return t;
      },
      createScriptURL: function createScriptURL(t) {
        return t;
      }
    }), createHTML = function createHTML(t) {
      return o.createHTML(t);
    }, createScript = function createScript(t) {
      return o.createScript(t);
    }, createScriptURL = function createScriptURL(t) {
      return o.createScriptURL(t);
    }, create = function create(t, r) {
      switch (t) {
       case c.HTML:
        return createHTML(r);

       case c.Script:
        return createScript(r);

       case c.ScriptURL:
        return createScriptURL(r);

       default:
        return r;
      }
    }, p = i.getAttributeType.bind(i), T = i.getPropertyType.bind(i), s = i.isHTML.bind(i), a = i.isScript.bind(i), f = i.isScriptURL.bind(i);
    return {
      name: n,
      isSupported: u,
      TrustedType: c,
      createHTML: createHTML,
      createScript: createScript,
      createScriptURL: createScriptURL,
      create: create,
      getAttributeType: p,
      convertAttributeToTrusted: function convertAttributeToTrusted(t, r, e, n, i) {
        var u = p(t, r, n, i);
        return u ? create(u, e) : e;
      },
      getPropertyType: T,
      convertPropertyToTrusted: function convertPropertyToTrusted(t, r, e, n) {
        var i = T(t, r, n);
        return i ? create(i, e) : e;
      },
      isHTML: s,
      isScript: a,
      isScriptURL: f
    };
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    trustedCreateElement.apply(this, updatedArgs);
    if (source.uniqueId) {
      Object.defineProperty(Window.prototype.toString, uniqueIdentifier, {
        value: flag,
        enumerable: false,
        writable: false,
        configurable: false
      });
    }
  } catch (e) {
    console.log(e);
  }
};
const apply = (args) => run({ name: "trusted-create-element", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
