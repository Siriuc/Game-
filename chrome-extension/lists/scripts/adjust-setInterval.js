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
const numbers = pickRules({"hosts":{"158.69.120.31":[0],"adshnk.com":[1],"adshrink.it":[1],"allinonerebornvip.blogspot.com":[2],"androidtop.net":[3],"apk4free.net":[4],"arkadium.com":[5],"auto-motor-i-sport.pl":[6],"busuu.com":[7],"coolmathgames.com":[8],"crosswordsolver.org":[5],"dl.surf":[9],"emulatorjs.com":[10],"fileq.games":[11],"freeomovie.to":[12],"gameflare.com":[13],"games.metro.us":[5],"games.miamiherald.com":[5],"games.word.tips":[14],"maxstream.video":[15],"menshealth.pl":[6],"motocykl-online.pl":[6],"mybestgames.dk":[16],"novelgames.com":[17],"play.dictionary.com":[18],"porngameshub.com":[19],"premid.app":[20],"runners-world.pl":[6],"send-anywhere.com":[21],"tempatwisata.pro":[22],"tvserial.it":[23],"ufreegames.com":[24],"womenshealth.pl":[6],"yasir252.com":[3]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["timeLeft","","0.02"],["count","","0.02"],["countdownValue"],["countdown","","0.02"],["clearInterval(","*","0.001"],["game will","","0.02"],["redirectId","*","0.02"],["clearInterval(a);k.current"],["/seconds_left|timer.div/","","0.001"],["-1)}","*","0.001"],[";},setTimeout(function(){","1000"],["countdown","1000","0.001"],["","1000"],["function () { [native code] }","","0.001"],["The game will start in","1000","0.02"],["counter","*","0.02"],["PrerollAd","*","0.001"],["skipAdSeconds","","0.02"],["generalTimeLeft","*","0.01"],["timer","","0.01"],["--","","0.05"],["autoClose","","0.02"],["/counter|Wait/","*","0.001"],["__tcfapi","*","0.001"],["preroll","","0.02"]];
const run = function adjustSetInterval(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function adjustSetInterval(source, matchCallback, matchDelay, boost) {
    var nativeSetInterval = window.setInterval;
    var matchRegexp = toRegExp(matchCallback);
    var intervalWrapper = function intervalWrapper(callback, delay) {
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
      return nativeSetInterval.apply(window, [ callback, delay, ...args ]);
    };
    window.setInterval = intervalWrapper;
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
    adjustSetInterval.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "adjust-setInterval", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
