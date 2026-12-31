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
const numbers = pickRules({"hosts":{"123telugu.com":[0],"aleklasa.pl":[1],"an1.com":[2],"animeidhentai.com":[3],"arkadium.com":[4],"asuracomic.net":[5],"biznesinfo.pl":[1],"domekiogrodek.pl":[1],"dvdgayonline.com":[6],"economictimes.indiatimes.com":[7],"flickr.com":[8],"flyordie.com":[9],"gamingbible.com":[10,11],"gizchina.com":[12],"goniec.pl":[1],"goracetematy.pl":[1],"imgur.com":[13],"independent.co.uk":[14,15,16],"interia.pl":[17,18],"jeja.pl":[19],"katfile.online":[20],"katfile.vip":[20],"katfile.ws":[20],"ladbible.com":[10,11],"lelum.pl":[1],"maxstream.video":[21],"moja-ostroleka.pl":[22],"okteve.com":[23],"pacjenci.pl":[1],"pogo.com":[24],"porndrake.com":[25],"portalparentingowy.pl":[1],"quizlet.com":[26],"redketchup.io":[27],"reshuolymp.ru":[28],"rolnikinfo.pl":[1],"rynek-kolejowy.pl":[1],"samehadaku.*":[29],"sdamgia.ru":[30],"smakosze.pl":[1],"spanishdict.com":[31],"sportbible.com":[10,11],"standard.co.uk":[32],"stream.cz":[33],"swiatzwierzat.pl":[1],"telugubulletin.com":[34],"top.gg":[35],"tragtorr.in":[36],"turysci.pl":[1],"tyla.com":[10,11],"ultimedia.com":[37],"unilad.co.uk":[11],"unilad.com":[10,11],"uniladtech.com":[10,11],"uppit.com":[38],"wetv.vip":[39]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["window.location.href = HOME","15000","0.001"],["/moviesetdelayed|0x|waitingForUserConsent/","*","0.001"],["countdown","1400"],["/\\(\\)=>.\\(.=>.-1\\)/","*","0.001"],["[native code]","*","0.02"],["/\\(\\)=>.\\(.-1\\)/","1000","0.001"],["countdown","1000","0.02"],["updateCounter();","","0.02"],["adTimerStartCount","1000"],["secTotal","","0.02"],["e()","3500","0.001"],["loadVideo","*","0.02"],["()=>e(","*","0.001"],["/function\\(\\)\\{try\\{|adBegan/","5000","0.02"],["/Autoplay|Piano/","*","0.02"],["[native code]","2500","0.02"],["[native code]","3000","0.02"],["location = '/#iwa_source=timeout'","15000","0.02"],["location.href = \"/#iwa_source=timeout\"","15000","0.02"],["show_game","*","0.001"],["tick","*","0.001"],[".fadeIn()","*","0.02"],["adBanner","*","0.001"],["verifyAndPlay","*","0.001"],["this.onComplete()","20000","0.02"],["setTimeoutIds_","*","0.001"],["-1","*","0.02"],["\"hidden\"!=document.visibilityState&&"],["function(){return","20000","0.00"],["player_embed","*","0.02"],["f(!1)","20000","0.001"],["function(){c(e)}","*"],["/Autoplay|Piano|Request timeout|player|hlsjs\\.start|r\\|\\|\\(e\\(\\)/","*","0.001"],["createSspError","*","0.001"],["window.location.href","15000"],["readyToVote","12000"],["antyadb","5000","0.001"],["[native code]","5000","0.02"],["#countdown","","0.02"],["onAdsCompleted","5000","0.02"]];
const run = function adjustSetTimeout(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function adjustSetTimeout(source, matchCallback, matchDelay, boost) {
    var nativeSetTimeout = window.setTimeout;
    var matchRegexp = toRegExp(matchCallback);
    var timeoutWrapper = function timeoutWrapper(callback, delay) {
      if (!isValidCallback(callback)) {
        var message = `Scriptlet can't be applied because of invalid callback: '${callbackToString(callback)}'`;
        logMessage(source, message);
      } else if (matchRegexp.test(callbackToString(callback)) && isDelayMatched(matchDelay, delay)) {
        delay *= getBoostMultiplier(boost);
        hit(source);
      }
      for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) {
        args[_key - 2] = arguments[_key];
      }
      return nativeSetTimeout.apply(window, [ callback, delay, ...args ]);
    };
    window.setTimeout = timeoutWrapper;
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
  function isValidCallback(n) {
    return "function" == typeof n || "string" == typeof n;
  }
  function callbackToString(t) {
    if ("function" == typeof t) return Function.prototype.toString.call(t);
    try {
      return String(t);
    } catch (n) {
      return Object.prototype.toString.call(t);
    }
  }
  function toRegExp(e) {
    var r = e || "", t = "/";
    if ("" === r) return new RegExp(".?");
    var n, i, s = r.lastIndexOf(t), a = r.substring(s + 1), g = r.substring(0, s + 1), u = (i = a, 
    (n = g).startsWith(t) && n.endsWith(t) && !n.endsWith("\\/") && function(e) {
      if (!e) return false;
      try {
        return new RegExp("", e), !0;
      } catch (e) {
        return false;
      }
    }(i) ? i : "");
    if (r.startsWith(t) && r.endsWith(t) || u) return new RegExp((u ? g : r).slice(1, -1), u);
    var c = r.replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(c);
  }
  function getBoostMultiplier(t) {
    var e = parseFloat(t), i = nativeIsNaN(e) || !nativeIsFinite(e) ? .05 : e;
    return i < .001 && (i = .001), i > 50 && (i = 50), i;
  }
  function isDelayMatched(a, e) {
    return shouldMatchAnyDelay(a) || e === getMatchDelay(a);
  }
  function logMessage(e, o) {
    var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], a = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3], {name: n, verbose: g} = e;
    if (r || g) {
      var i = console.log;
      a ? i(`${n}: ${o}`) : Array.isArray(o) ? i(`${n}:`, ...o) : i(`${n}:`, o);
    }
  }
  function nativeIsNaN(N) {
    return (Number.isNaN || window.isNaN)(N);
  }
  function nativeIsFinite(i) {
    return (Number.isFinite || window.isFinite)(i);
  }
  function getMatchDelay(a) {
    var e = parseInt(a, 10);
    return nativeIsNaN(e) ? 1e3 : e;
  }
  function shouldMatchAnyDelay(n) {
    return "*" === n;
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    adjustSetTimeout.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "adjust-setTimeout", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
