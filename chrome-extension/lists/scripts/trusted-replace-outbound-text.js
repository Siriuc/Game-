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
const numbers = pickRules({"hosts":{"chatgpt.com":[0,1,2],"infinityscans.net":[3,4],"infinityscans.org":[3,4],"infinityscans.xyz":[3,4],"uploadmall.com":[5]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["TextDecoder.prototype.decode","/^\\s*\\{\\s*\"type\"\\s*:\\s*\"ads\"\\s*,(?=[^\\r\\n]*?\"ads_request_id\"\\s*:)[^\\r\\n]*\\}\\s*$/","{}"],["TextDecoder.prototype.decode","/(<span\\b(?![^>]*\\bdata-clear-all)[^>]*\\bdata-conversation-control=\")assistant-ads\"/g","$1assistant-xds\""],["TextDecoder.prototype.decode","\"type\":\"ads\",\"visibility\":{\"status\":\"allowed\"","\"type\":\"ads\",\"visibility\":{\"status\":\"hidden\""],["atob","window.matchMedia('(display-mode: standalone)').matches","!0"],["atob","/[\\s\\S]*?(pagead2\\.googlesyndication\\.com|depend on advertisement)[\\s\\S]*?window\\.stop\\(\\)[\\s\\S]*/"],["atob","//pagead2.googlesyndication.com/pagead/js/adsbygoogle.js","data:text/javascript;base64,KCk9Pnt9"]];
const run = function trustedReplaceOutboundText(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function trustedReplaceOutboundText(source, methodPath) {
    var textToReplace = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "";
    var replacement = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "";
    var decodeMethod = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : "";
    var stack = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : "";
    var logContent = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : "";
    if (!methodPath) {
      return;
    }
    if (stack && !isValidStrPattern(stack)) {
      logMessage(source, `Invalid stack: ${stack}`);
      return;
    }
    try {
      toRegExp(textToReplace);
    } catch (_unused) {
      logMessage(source, `Invalid textToReplace: ${textToReplace}`);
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
    var isValidBase64 = function isValidBase64(str) {
      try {
        if (str === "") {
          return false;
        }
        var decodedString = atob(str);
        var encodedString = btoa(decodedString);
        var stringWithoutPadding = str.replace(/=+$/, "");
        var encodedStringWithoutPadding = encodedString.replace(/=+$/, "");
        return encodedStringWithoutPadding === stringWithoutPadding;
      } catch (e) {
        return false;
      }
    };
    var decodeAndReplaceContent = function decodeAndReplaceContent(content, pattern, textReplacement, decode, log) {
      switch (decode) {
       case "base64":
        try {
          if (!isValidBase64(content)) {
            logMessage(source, `Text content is not a valid base64 encoded string: ${content}`);
            return content;
          }
          var decodedContent = atob(content);
          if (log) {
            logMessage(source, `Decoded text content: ${decodedContent}`);
          }
          var modifiedContent = textToReplace ? decodedContent.replace(pattern, textReplacement) : decodedContent;
          if (log) {
            var message = modifiedContent !== decodedContent ? `Modified decoded text content: ${modifiedContent}` : "Decoded text content was not modified";
            logMessage(source, message);
          }
          var encodedContent = btoa(modifiedContent);
          return encodedContent;
        } catch (e) {
          return content;
        }

       default:
        return content.replace(pattern, textReplacement);
      }
    };
    var logOriginalContent = !textToReplace || !!logContent;
    var logModifiedContent = !!logContent;
    var logDecodedContent = !!decodeMethod && !!logContent;
    var isMatchingSuspended = false;
    var objectWrapper = function objectWrapper(target, thisArg, argumentsList) {
      if (isMatchingSuspended || methodOwner !== base && thisArg !== base) {
        return Reflect.apply(target, thisArg, argumentsList);
      }
      isMatchingSuspended = true;
      try {
        var result = Reflect.apply(target, thisArg, argumentsList);
        var stackTrace = "";
        var isStackTraceRead = false;
        if (stack) {
          try {
            stackTrace = String((new Error).stack || "");
            isStackTraceRead = true;
          } catch (_unused2) {}
        }
        if (stack && (!isStackTraceRead || !matchStackTrace(stack, addStackTraceMessageLine(stackTrace)))) {
          return result;
        }
        hit(source);
        if (typeof result === "string") {
          if (logOriginalContent) {
            logMessage(source, `Original text content: ${result}`);
          }
          var patternRegexp = toRegExp(textToReplace);
          var modifiedContent = textToReplace || logDecodedContent ? decodeAndReplaceContent(result, patternRegexp, replacement, decodeMethod, logContent) : result;
          if (logModifiedContent) {
            var message = modifiedContent !== result ? `Modified text content: ${modifiedContent}` : "Text content was not modified";
            logMessage(source, message);
          }
          return modifiedContent;
        }
        logMessage(source, "Content is not a string");
        return result;
      } finally {
        isMatchingSuspended = false;
      }
    };
    var objectHandler = {
      apply: objectWrapper,
      get: getFunctionProxyProperty
    };
    methodOwner[prop] = new Proxy(nativeMethod, objectHandler);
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
  function isValidStrPattern(t) {
    try {
      return toRegExp(t), !0;
    } catch (t) {
      return false;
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
  function logMessage(e, o) {
    var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], a = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3], {name: n, verbose: g} = e;
    if (r || g) {
      var i = console.log;
      a ? i(`${n}: ${o}`) : Array.isArray(o) ? i(`${n}:`, ...o) : i(`${n}:`, o);
    }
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
  function isEmptyObject(t) {
    return 0 === Object.keys(t).length && !t.prototype;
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
  function getFunctionProxyProperty(t, r, e) {
    if ("toString" === r) {
      var n = Reflect.getOwnPropertyDescriptor(t, r);
      if (!n || n.configurable) return t.toString.bind(t);
    }
    return Reflect.get(t, r, e);
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    trustedReplaceOutboundText.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "trusted-replace-outbound-text", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
