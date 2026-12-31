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
const numbers = pickRules({"hosts":{"2471688.xyz":[0],"7vibelife.com":[1],"adultcomixxx.com":[2],"aipebel.com":[1],"allrecipes.com":[3],"androidadult.com":[2],"anikyuu.to":[4],"anime3rb.com":[5],"arabshentai.com":[4],"arigl.com":[4],"asia2tv.com":[4],"asianboy.fans":[4],"bhg.com":[3],"biosjourney.com":[6],"bispehsaasprogram.com":[6],"bluedollar.net":[4],"boyfuck.me":[4],"brides.com":[3],"buzzfeed.com":[3],"buzzfeednews.com":[3],"byrdie.com":[3],"comingsoon.net":[7],"creditshui.com":[1],"cybermania.ws":[1,4],"dailyictpost.com":[6],"dailypaws.com":[3],"drama-online.tv":[1],"dreadcentral.com":[8],"ecropper.in":[9],"esladvice.com":[6],"euronews.com":[10],"evaki.fun":[11],"ew.com":[3],"filmyzones.com":[1],"fmovies.nz":[12],"freepatternsarea.com":[4],"freereadnovel.online":[4],"freewebcart.com":[1],"gamer18.net":[1],"gosbagotui.com":[13],"gsmarena.com":[14],"health.com":[3],"hiraethtranslation.com":[4],"hoofoot.net":[15],"hunterscomics.com":[1],"idlixvip.asia":[4],"instyle.com":[3],"interestingengineering.com":[3],"investopedia.com":[3],"jobnoid.net":[4],"jouasbgo.com":[13],"jpopsingles.eu":[16,17,1],"kurir.rs":[3],"leckerschmecker.me":[3],"lewdsteam.com":[2],"magicgameworld.com":[4],"mamainastitch.com":[3],"mangacrab.org":[4],"manhwass.com":[1],"medicalstudyzone.com":[4],"moin.de":[3],"mtgphil.org":[4],"multiplayercarparking.com":[6],"mydomaine.com":[3],"nasdaqfutures.org":[4],"niganpro.com":[4],"noctua.paris":[18],"okpeliz.com":[1],"parents.com":[3],"peopleenespanol.com":[3],"pikabu.ru":[19],"pilot.wp.pl":[20],"poetryinurdu.pk":[6],"pornflixhd.com":[11],"postalcode.com.pk":[6],"q7v3k8m2p1.top":[21],"realsimple.com":[3],"redboxtvapks.com":[6],"resultlogin.com.bd":[6],"s0ft4pc.com":[4],"sampledrive.org":[4],"sezium.com":[4],"shape.com":[3],"shorttrick.in":[1],"skiplinks.xyz":[2],"sonixgvn.net":[22,1],"southernliving.com":[3],"sportnews.to":[11],"sportshub.to":[11],"stuckonsweet.com":[3],"superherohype.com":[7],"superpsx.com":[16,17,1],"taurus.topmanhuas.org":[4],"techedubyte.com":[11],"thebalancemoney.com":[3],"thefirearmblog.com":[3],"themepluginblog.com":[23],"themezon.net":[23],"thespruce.com":[3],"thesprucepets.com":[3],"trafficexwire.com":[4],"tripsavvy.com":[3],"tuktukcinma.com":[1],"uniquestream.net":[24],"vercanalesdominicanos.com":[1],"verywellfit.com":[3],"verywellmind.com":[3],"winfuture.de":[8,3],"worldhistory.org":[3],"yaoimangaonline.com":[25]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["HTMLAnchorElement.prototype.click"," ","prevent"],["DOMTokenList.prototype.add","\"-style-\""],["document.write","\"track\""],["Element.prototype.setAttribute"," |\"error-report.com\""],["DOMTokenList.prototype.add","/^(?!.*(n2))(?!.*(container))(?!.*(age))(?!.*(spacer))(?!.*(zone))(?!.*(footer))(?!.*(diagnostic))(?!.*(ray))(?!.*(text)).*-(?!.*(favicon))(?!.*(msg))(?!.*(ring))(?!.*(lang))(?!.*(hover))(?!.*(loaded)).*/"],["Document.prototype.querySelector","/^\\[data-q\\]$/","prevent"],["Storage.prototype.getItem","/[0-9]/","prevent"],["HTMLScriptElement.prototype.setAttribute","\"data-sdk\"","abort","inlineScript"],["Element.prototype.setAttribute"," |\"html-load.com\""],["Node.prototype.appendChild","{\"nodeName\":\"DIV\",\"className\":\"adsbox\"}","abort"],["Element.prototype.setAttribute"," |\"adheader\"","prevent"],["DOMTokenList.prototype.add","\"-\""],["localStorage.getItem","\"unloaded_at\""],["Storage.prototype.getItem","\"adcsh_dbg\""],["JSON.parse","/\\/www\\.amazon\\.[\\s\\S]*?media-amazon.com/","prevent"],["Document.prototype.querySelectorAll","/^video,audio$/","abort"],["Array.prototype.includes","\"error\""],["fetch","\"pagead2.googlesyndication.com\""],["localStorage.removeItem","is_vip","prevent"],["Object.defineProperties"," |{\"render\":{\"value\":\"#\"}}","prevent"],["localStorage.getItem","/WPadbd|WPsad/","prevent"],["localStorage.getItem","\"adfox_vault_\""],["fetch","\"cdn.vlitag.com\""],["Element.prototype.getAttribute","\"data-adblock\"","prevent"],["Element.prototype.setAttribute","\"data-ad-slot\""],["Document.prototype.createElement","\"script\"","prevent","litespeed/js"]];
const run = function trustedSuppressNativeMethod(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function trustedSuppressNativeMethod(source, methodPath, signatureStr) {
    var how = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "abort";
    var stack = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : "";
    if (!methodPath || !signatureStr) {
      return;
    }
    var IGNORE_ARG_SYMBOL = " ";
    var suppress = how === "abort" ? getAbortFunc() : function() {};
    var signatureMatcher;
    try {
      signatureMatcher = splitByPipeRespectingRegex(signatureStr).map((function(value) {
        return value === IGNORE_ARG_SYMBOL ? value : inferValue(value);
      }));
    } catch (e) {
      logMessage(source, `Could not parse the signature matcher: ${getErrorMessage(e)}`);
      return;
    }
    var getPathParts = getPropertyInChain;
    var {base: base, chain: chain, prop: prop} = getPathParts(window, methodPath);
    if (typeof chain !== "undefined") {
      logMessage(source, `Could not reach the end of the prop chain: ${methodPath}`);
      return;
    }
    var methodOwner = getMethodOwner(base, prop);
    var nativeMethod = methodOwner[prop];
    if (!nativeMethod || typeof nativeMethod !== "function") {
      logMessage(source, `Could not retrieve the method: ${methodPath}`);
      return;
    }
    function matchMethodCall(nativeArguments, matchArguments) {
      return matchArguments.every((function(matcher, i) {
        if (matcher === IGNORE_ARG_SYMBOL) {
          return true;
        }
        var argument = nativeArguments[i];
        return isValueMatched(argument, matcher);
      }));
    }
    var isMatchingSuspended = false;
    function apply(target, thisArg, argumentsList) {
      if (isMatchingSuspended || methodOwner !== base && thisArg !== base) {
        return Reflect.apply(target, thisArg, argumentsList);
      }
      var isMatching = false;
      isMatchingSuspended = true;
      try {
        isMatching = (!stack || matchStackTrace(stack, addStackTraceMessageLine(String((new Error).stack || "")))) && matchMethodCall(argumentsList, signatureMatcher);
      } catch (e) {
        logMessage(source, `Could not match the call: ${getThrownValueMessage(e)}`);
      } finally {
        isMatchingSuspended = false;
      }
      if (isMatching) {
        hit(source);
        return suppress();
      }
      return Reflect.apply(target, thisArg, argumentsList);
    }
    methodOwner[prop] = new Proxy(nativeMethod, {
      apply: apply,
      get: getFunctionProxyProperty
    });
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
  function getPropertyInChain(e, r) {
    var n = r.indexOf(".");
    if (-1 === n) return {
      base: e,
      prop: r
    };
    var i = r.slice(0, n);
    if (null === e) return {
      base: e,
      prop: i,
      chain: r
    };
    var t = e[i];
    return r = r.slice(n + 1), (e instanceof Object || "object" == typeof e) && isEmptyObject(e) || null === t ? {
      base: e,
      prop: i,
      chain: r
    } : void 0 !== t ? getPropertyInChain(t, r) : (Object.defineProperty(e, i, {
      configurable: true
    }), {
      base: e,
      prop: i,
      chain: r
    });
  }
  function getMethodOwner(t, e) {
    try {
      if ("undefined" != typeof Storage && t instanceof Storage && !Object.prototype.hasOwnProperty.call(t, e)) return Storage.prototype;
    } catch (t) {}
    return t;
  }
  function inferValue(r) {
    if ("undefined" !== r) {
      if ("false" === r) return false;
      if ("true" === r) return true;
      if ("null" === r) return null;
      if ("NaN" === r) return NaN;
      if (r.startsWith("/") && r.endsWith("/")) return toRegExp(r);
      var e = Number(r);
      if (!nativeIsNaN(e)) {
        if (Math.abs(e) > 32767) throw new Error("number values bigger than 32767 are not allowed");
        return e;
      }
      try {
        var t = JSON.parse(r);
        if (t instanceof Object || "string" == typeof t) return t;
      } catch (e) {
        return r;
      }
      return r;
    }
  }
  function isValueMatched(t, r) {
    return "function" != typeof t && (nativeIsNaN(t) ? nativeIsNaN(r) : null == t || "number" == typeof t || "boolean" == typeof t ? t === r : "string" == typeof t ? ("string" == typeof r || r instanceof RegExp) && isStringMatched(t, r) : Array.isArray(t) && Array.isArray(r) ? isArrayMatched(t, r) : !(!isArbitraryObject(t) || !isArbitraryObject(r)) && isObjectMatched(t, r));
  }
  function getAbortFunc() {
    var r = randomId(), n = false;
    return function() {
      throw n || (window.onerror = createOnErrorHandler(r), n = true), new ReferenceError(r);
    };
  }
  function matchStackTrace(e, t) {
    if (!e || "" === e) return true;
    var r = backupRegExpValues();
    if (shouldAbortInlineOrInjectedScript(e, t)) return r.length && r[0] !== RegExp.$1 && restoreRegExpValues(r), 
    true;
    var n = toRegExp(e), a = t.split("\n").slice(2).map((function(e) {
      return e.trim();
    })).join("\n");
    return r.length && r[0] !== RegExp.$1 && restoreRegExpValues(r), getNativeRegexpTest().call(n, a);
  }
  function addStackTraceMessageLine(r) {
    for (var t = r.split("\n"), n = 0; n < t.length; n += 1) if (t[n].trim().startsWith("at ")) return r;
    return `Error\n${r}`;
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
  function getThrownValueMessage(t) {
    if (null === t || "object" != typeof t && "function" != typeof t) return String(t);
    try {
      var {message: e} = t;
      return "string" == typeof e ? e : "";
    } catch (t) {
      return "";
    }
  }
  function splitByPipeRespectingRegex(e) {
    for (var i = [], n = "", t = false, f = 0; f < e.length; ) {
      var r = e[f];
      if (t) {
        if ("/" === r) {
          for (var u = 0, o = n.length - 1; o >= 0 && "\\" === n[o]; ) u += 1, o -= 1;
          if (u % 2 == 0) {
            for (n += r, f += 1; f < e.length && /[gimsuy]/.test(e[f]); ) n += e[f], f += 1;
            t = false;
            continue;
          }
        }
      } else {
        if ("/" === r && "" === n) {
          t = true, n += r, f += 1;
          continue;
        }
        if ("|" === r) {
          i.push(n), n = "", f += 1;
          continue;
        }
      }
      n += r, f += 1;
    }
    return i.push(n), i;
  }
  function getFunctionProxyProperty(t, r, e) {
    if ("toString" === r) {
      var n = Reflect.getOwnPropertyDescriptor(t, r);
      if (!n || n.configurable) return t.toString.bind(t);
    }
    return Reflect.get(t, r, e);
  }
  function shouldAbortInlineOrInjectedScript(t, i) {
    var r = "inlineScript", n = "injectedScript", isInlineScript = function isInlineScript(t) {
      return t.includes(r);
    }, isInjectedScript = function isInjectedScript(t) {
      return t.includes(n);
    };
    if (!isInlineScript(t) && !isInjectedScript(t)) return false;
    var e = window.location.href, s = e.indexOf("#");
    -1 !== s && (e = e.slice(0, s));
    var c = i.split("\n").slice(2).map((function(t) {
      return t.trim();
    })).map((function(t) {
      var i, s = /(.*?@)?(\S+)(:\d+)(:\d+)\)?$/.exec(t);
      if (s) {
        var c, l, a = s[2], u = s[3], o = s[4];
        if (null !== (c = a) && void 0 !== c && c.startsWith("(") && (a = a.slice(1)), null !== (l = a) && void 0 !== l && l.startsWith("<anonymous>")) {
          var d;
          a = n;
          var f = void 0 !== s[1] ? s[1].slice(0, -1) : t.slice(0, s.index).trim();
          null !== (d = f) && void 0 !== d && d.startsWith("at") && (f = f.slice(2).trim()), 
          i = `${f} ${a}${u}${o}`.trim();
        } else i = a === e ? `${r}${u}${o}`.trim() : `${a}${u}${o}`.trim();
      } else i = t;
      return i;
    }));
    if (c) for (var l = 0; l < c.length; l += 1) {
      if (isInlineScript(t) && c[l].startsWith(r) && c[l].match(toRegExp(t))) return true;
      if (isInjectedScript(t) && c[l].startsWith(n) && c[l].match(toRegExp(t))) return true;
    }
    return false;
  }
  function getNativeRegexpTest() {
    var t = Object.getOwnPropertyDescriptor(RegExp.prototype, "test"), e = null == t ? void 0 : t.value;
    if (t && "function" == typeof t.value) return e;
    throw new Error("RegExp.prototype.test is not a function");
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
  function randomId() {
    return Math.random().toString(36).slice(2, 9);
  }
  function createOnErrorHandler(r) {
    var n = window.onerror;
    return function(e) {
      if ("string" == typeof e && e.includes(r)) return true;
      if (n instanceof Function) {
        for (var t = arguments.length, o = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) o[i - 1] = arguments[i];
        return n.apply(window, [ e, ...o ]);
      }
      return false;
    };
  }
  function isEmptyObject(t) {
    return 0 === Object.keys(t).length && !t.prototype;
  }
  function isArbitraryObject(r) {
    return !(null === r || "object" != typeof r || Array.isArray(r) || r instanceof RegExp);
  }
  function isStringMatched(t, n) {
    return "string" == typeof n ? "" === n ? t === n : t.includes(n) : n instanceof RegExp && n.test(t);
  }
  function isArrayMatched(r, n) {
    if (0 === r.length) return 0 === n.length;
    if (0 === n.length) return false;
    for (var t, _loop = function _loop() {
      var t = n[e];
      return r.some((function(r) {
        return isValueMatched(r, t);
      })) ? 0 : {
        v: false
      };
    }, e = 0; e < n.length; e += 1) if (0 !== (t = _loop()) && t) return t.v;
    return true;
  }
  function isObjectMatched(e, t) {
    for (var r = Object.keys(t), a = 0; a < r.length; a += 1) {
      var c = r[a], n = e[c];
      if (!isValueMatched(n, t[c])) return false;
    }
    return true;
  }
  function backupRegExpValues() {
    try {
      for (var r = [], e = 1; e < 10; e += 1) {
        var a = `$${e}`;
        if (!RegExp[a]) break;
        r.push(RegExp[a]);
      }
      return r;
    } catch (r) {
      return [];
    }
  }
  function restoreRegExpValues(e) {
    if (e.length) try {
      var r = "";
      r = 1 === e.length ? `(${e[0]})` : e.reduce((function(e, r, t) {
        return 1 === t ? `(${e}),(${r})` : `${e},(${r})`;
      }));
      var t = new RegExp(r);
      e.toString().replace(t, "");
    } catch (e) {
      var n = `Failed to restore RegExp values: ${e}`;
      console.log(n);
    }
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    trustedSuppressNativeMethod.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "trusted-suppress-native-method", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
