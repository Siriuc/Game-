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
const numbers = pickRules({"hosts":{"1qwebplay.xyz":[0],"4everproxy.com":[1],"4shared.com":[2],"9animetv.to":[0],"adblockeronstape.me":[3],"adblockplustape.xyz":[3],"adblockstreamtape.*":[3],"adblockstrtape.link":[3],"adblockstrtech.link":[3],"advertape.net":[3],"advertisertape.com":[3],"amanchourasia.in":[4],"anikai.to":[5],"animedb.in":[6],"aniwave.best":[7],"antiadtape.com":[3],"apkmody.io":[0],"appnee.com":[8],"arcasiangrocer.store":[0],"archive.fo":[9],"archive.is":[9],"archive.li":[9],"archive.md":[9],"archive.ph":[9],"archive.today":[9],"archive.vn":[9],"beverfood.com":[10],"btdig.com":[9],"buffsports.stream":[0],"calculator-online.net":[11],"clapway.com":[12],"client.falixnodes.net":[13],"codevn.net":[14],"comix.to":[5],"cryptofun.space":[8],"dlhd.*":[0],"dragontea.ink":[15,16],"erogarga.com":[17],"everexam.in":[18],"faktykaliskie.pl":[19],"fastcoin.ga":[8],"filmweb.pl":[20],"freemc.host":[21],"freex2line.online":[22],"fstream365.com":[0],"getfiles.co.uk":[23],"gettapeads.com":[3],"gmanga.me":[0],"harimanga.com":[0],"hdtoday.tv":[0],"hitsports.pro":[0],"hobby-machinist.com":[24],"holymanga.net":[0],"igay69.com":[25],"itopmusic.com":[0],"javxxx.me":[17],"justlightnovels.com":[8],"kick4ss.com":[0],"klmanga.*":[0],"laptrinhx.com":[26],"lascimmiapensa.com":[12],"leechpremium.net":[27],"macbed.com":[28],"manga1000.*":[0],"mangareader.to":[0],"marinetraffic.live":[29],"matzoo.pl":[30],"milfnut.com":[31],"mocah.org":[32],"moddroid.com":[0],"movies123.pk":[0],"msmxtended.org":[8],"multiup.io":[33],"my1ink.*":[34],"myl1nk.*":[34],"myli3k.*":[34],"mylink.*":[34],"needrom.com":[35],"netcine.*":[0],"noblocktape.com":[3],"openlua.cloud":[36],"pelismart.com":[0],"pisupisu.pl":[37],"pluspremieres.*":[38],"projectfreetv.mx":[0],"purepc.pl":[39],"r3ndy.com":[40],"reevown.com":[8],"search.entireweb.com":[41],"secretflying.com":[32],"shavetape.*":[3],"smart.siendu.com":[42],"snay.io":[43],"soninow.com":[32],"stape.fun":[3],"strcloud.link":[3],"strcsh.xyz":[44],"streamadblocker.*":[3],"streamadblockplus.com":[3],"streamcash.to":[44],"streamtape.*":[3],"streamtape.com":[3],"strtape.cloud":[3],"sunhope.it":[10],"swift4claim.com":[8],"tapeadsenjoyer.com":[3],"tapeadvertisement.com":[3],"tapelovesads.org":[3],"tapepops.com":[3],"tapewithadblock.org":[3],"ticketmaster.sg":[45],"topcartoons.tv":[0],"tpead.net":[3],"tranimeizle.*":[8],"ttsfree.com":[46],"universanime.co":[0],"videocardz.com":[47],"vuzopedia.ru":[48],"watchadsontape.com":[3],"watchcartoononline.bz":[0],"y2mate.com":[0]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["[$."],["document.createElement","500"],[".append","1000"],["adblock","700"],["showAdblockNotice"],["/\\+3e4>.*<0\\)\\){var/","3000"],["window.getComputedStyle"],["popunder"],["/.\\.display=='hidden'[\\s\\S]*?.\\.visibility=='none'/"],["fetch"],["adblock"],[".css('display','block');"],["aadb_get_data"],["amzn_aps_csm"],["['offsetHeight']"],["_0x"],["/errorcode|img:[\\s\\S]*?\\)\\.remove\\(\\)/"],["BetterJsPop"],["/.\\.display\\s?==\\s?'hidden'[\\s\\S]*?.\\.visibility\\s?==\\s?'none'/"],["/.\\.display == \"hidden\"[\\s\\S]*?.\\.visibility == \"none\"/"],[".offsetHeight&&0!=="],["adsbygoogle","1000"],["=Date["],[".offsetHeight"],["options"],["+t.css_class.show"],["showAdblock"],["iframe"],["clientHeight"],["/adblock/i"],["bait.offsetParent"],["createOverlay()"],["adsbygoogle"],["$(\"form\").submit()"],["/0x|dBodySize/"],["/adsbygoogle|\\.offsetHeight&&0!=|\\.innerHTML=[\\s\\S]*?(Adblock|advertisement)/"],["contentDocument?.body?.querySelector"],[".offsetParent === null"],["/\\['\\\\x[\\s\\S]*?checkInterval/"],["/fixbg\\(\\)|unhd2\\(\\)/"],["hashLink"],["addAds"],["/ad ?block/i"],["hasAdBlock"],["/pause|getComputedStyle|tampered/"],["++failCount"],["show_alert_adblock"],["hasVisibleMediavineAds"],["fab"]];
const run = function preventSetInterval(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function preventSetInterval(source, matchCallback, matchDelay) {
    var shouldLog = typeof matchCallback === "undefined" && typeof matchDelay === "undefined";
    var handlerWrapper = function handlerWrapper(target, thisArg, args) {
      var callback = args[0];
      var delay = args[1];
      var shouldPrevent = false;
      if (shouldLog) {
        hit(source);
        logMessage(source, `setInterval(${callbackToString(callback)}, ${delay})`, true);
      } else {
        shouldPrevent = isPreventionNeeded({
          callback: callback,
          delay: delay,
          matchCallback: matchCallback,
          matchDelay: matchDelay
        });
      }
      if (shouldPrevent) {
        hit(source);
        args[0] = noopFunc;
      }
      return target.apply(thisArg, args);
    };
    var setIntervalHandler = {
      apply: handlerWrapper
    };
    window.setInterval = new Proxy(window.setInterval, setIntervalHandler);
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
  function noopFunc() {}
  function isPreventionNeeded(a) {
    var {callback: e, delay: t, matchCallback: l, matchDelay: r} = a;
    if (!isValidCallback(e)) return false;
    if (!isValidMatchStr(l) || r && !isValidMatchNumber(r)) return false;
    var {isInvertedMatch: c, matchRegexp: i} = parseMatchArg(l), {isInvertedDelayMatch: n, delayMatch: s, delayMinMatch: d, delayMaxMatch: h, isDelayRange: M} = parseDelayArg(r), y = parseRawDelay(t), v = callbackToString(e);
    return M || null !== s ? l ? i.test(v) !== c && isPreventDelayMatched(M, d, h, s, n, y) : isPreventDelayMatched(M, d, h, s, n, y) : i.test(v) !== c;
  }
  function logMessage(e, o) {
    var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], a = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3], {name: n, verbose: g} = e;
    if (r || g) {
      var i = console.log;
      a ? i(`${n}: ${o}`) : Array.isArray(o) ? i(`${n}:`, ...o) : i(`${n}:`, o);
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
  function nativeIsNaN(N) {
    return (Number.isNaN || window.isNaN)(N);
  }
  function parseMatchArg(t) {
    var e = !!t && (null == t ? void 0 : t.startsWith("!")), a = e ? t.slice(1) : t;
    return {
      isInvertedMatch: e,
      matchRegexp: toRegExp(a),
      matchValue: a
    };
  }
  function parseDelayArg(a) {
    var l = null == a ? void 0 : a.startsWith("!"), e = l ? a.slice(1) : a, n = e ? e.indexOf("-") : -1;
    if (-1 !== n) {
      var t = e.slice(0, n), i = e.slice(n + 1), s = "" === t ? null : parseFloat(t), M = "" === i ? null : parseFloat(i), u = "" === t || null !== s && !nativeIsNaN(s), c = "" === i || null !== M && !nativeIsNaN(M);
      return u && c && (null !== s || null !== M) ? {
        isInvertedDelayMatch: l,
        delayMatch: null,
        delayMinMatch: s,
        delayMaxMatch: M,
        isDelayRange: true
      } : {
        isInvertedDelayMatch: l,
        delayMatch: null,
        delayMinMatch: null,
        delayMaxMatch: null,
        isDelayRange: true
      };
    }
    var r = parseInt(e, 10);
    return {
      isInvertedDelayMatch: l,
      delayMatch: nativeIsNaN(r) ? null : r,
      delayMinMatch: null,
      delayMaxMatch: null,
      isDelayRange: false
    };
  }
  function isPreventDelayMatched(l, n, u, e, t, r) {
    return l ? (null !== n || null !== u) && "number" == typeof r && ((null === n || r >= n) && (null === u || r <= u)) !== t : null === e || r === e !== t;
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
  function isValidMatchStr(t) {
    var i = t;
    return null != t && t.startsWith("!") && (i = t.slice(1)), isValidStrPattern(i);
  }
  function isValidStrPattern(t) {
    try {
      return toRegExp(t), !0;
    } catch (t) {
      return false;
    }
  }
  function nativeIsFinite(i) {
    return (Number.isFinite || window.isFinite)(i);
  }
  function isValidMatchNumber(a) {
    var e = a;
    null != a && a.startsWith("!") && (e = a.slice(1));
    var i = e.indexOf("-");
    if (-1 !== i) {
      var t = e.slice(0, i), s = e.slice(i + 1), n = "" === t || !nativeIsNaN(parseFloat(t)) && nativeIsFinite(parseFloat(t)), r = "" === s || !nativeIsNaN(parseFloat(s)) && nativeIsFinite(parseFloat(s));
      return !(!n || !r || "" === t && "" === s);
    }
    var l = parseFloat(e);
    return !nativeIsNaN(l) && nativeIsFinite(l);
  }
  function parseRawDelay(a) {
    var e = Math.floor(parseInt(a, 10));
    return "number" != typeof e || nativeIsNaN(e) ? a : e;
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    preventSetInterval.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "prevent-setInterval", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
