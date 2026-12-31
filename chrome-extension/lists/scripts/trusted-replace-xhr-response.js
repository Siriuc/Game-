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
const numbers = pickRules({"hosts":{"filext.com":[0],"lookmovie.pn":[1],"lookmovie2.la":[1],"lookmovie2.to":[1],"nba.com":[2],"pandora.com":[3],"scribd.com":[4],"toonitube.com":[5],"truthsocial.com":[6],"watch.shout-tv.com":[7],"watch.shudder.com":[7],"yandex-video.naydex.net":[8]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["/.*_preview_video.*/","","/acs"],["/Timeout\":\\d+/","Timeout\":0","/api/v"],["/#EXT-X-DATERANGE:ID=\"AD-BREAK:[\\s\\S]*?(\\.googlevideo\\/|fwmrm\\.net)[\\s\\S]*?#EXT-X-DISCONTINUITY/","","/\\.akamaized\\.net\\/(vod|live)-.*\\/.*\\/hls-.*\\/.*\\.m3u8/"],["/((?:rewardThresholdSeconds|skipDelaySeconds)\\s*:\\s*)\\d+,/g","$1 0,","adserver.pandora.com/haymaker/api/"],["\"smartAdsForAccessNoAds\":false","\"smartAdsForAccessNoAds\":true","/afa"],["/(img.{1,50})onerror=\"location\\.replace.{1,50}?\"/","$1","/comments"],["*","[{\"ad\":{\"account\":{\"id\":\"\",\"username\":\"\",\"acct\":\"\",\"display_name\":\"\",\"locked\":false,\"bot\":false,\"discoverable\":true,\"group\":false,\"created_at\":\"\",\"note\":\"<p></p>\",\"url\":\"\",\"avatar\":\"\",\"avatar_static\":\"\",\"header\":\"\",\"header_static\":\"\",\"followers_count\":0,\"following_count\":0,\"statuses_count\":0,\"last_status_at\":null,\"verified\":false,\"location\":\"\",\"website\":\"\",\"emojis\":[],\"fields\":[]},\"card\":{\"author_name\":\"\",\"author_url\":\"https://duckduckgo.com/\",\"blurhash\":null,\"description\":\"\",\"embed_url\":\"\",\"height\":315,\"html\":\"\",\"image\":\"https://truthsocial.com/proxy/\",\"provider_name\":\"Featured Ad\",\"provider_url\":\"https://duckduckgo.com/\",\"title\":\"\",\"type\":\"link\",\"url\":\"https://duckduckgo.com/\",\"width\":420},\"metrics\":{\"impression\":\"\",\"expires_at\":\"\",\"reason\":\"\"}},\"status\":null,\"provider\":\"revcontent\"}]","/truth/ads"],["/#EXTINF:.*\\n.*(\\/segment.*-mediatailor-config-via-sdk\\/|cdnakamai-ads\\.endeavorstreaming\\.net).*\\n(#EXT-X-DISCONTINUITY\\n)?/g","",".m3u8"],["/(<VAST[\\s\\S]*?>)[\\s\\S]*<\\/VAST>/","\\$1<\\/VAST>","strm.yandex.ru"]];
const run = function trustedReplaceXhrResponse(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function trustedReplaceXhrResponse(source) {
    var pattern = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "";
    var replacement = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "";
    var propsToMatch = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "";
    var verbose = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : false;
    if (typeof Proxy === "undefined") {
      return;
    }
    if (pattern === "" && replacement !== "") {
      var message = "Pattern argument should not be empty string.";
      logMessage(source, message);
      return;
    }
    var shouldLog = pattern === "" && replacement === "";
    var shouldLogContent = verbose === "true";
    var nativeOpen = window.XMLHttpRequest.prototype.open;
    var nativeSend = window.XMLHttpRequest.prototype.send;
    var matchedXhrRequests = new Set;
    var xhrRequestHeaders = new Map;
    var forgedRequests = new WeakMap;
    var xhrData;
    var openWrapper = function openWrapper(target, thisArg, args) {
      xhrData = getXhrData.apply(null, args);
      if (shouldLog) {
        var _message = `xhr( ${objectToString(xhrData)} )`;
        logMessage(source, _message, true);
        hit(source);
        return Reflect.apply(target, thisArg, args);
      }
      if (matchRequestProps(source, propsToMatch, xhrData)) {
        matchedXhrRequests.add(thisArg);
      }
      if (matchedXhrRequests.has(thisArg) && !xhrRequestHeaders.has(thisArg)) {
        xhrRequestHeaders.set(thisArg, []);
        var setRequestHeaderWrapper = function setRequestHeaderWrapper(target, thisArg, args) {
          var headers = xhrRequestHeaders.get(thisArg);
          if (headers) {
            headers.push(args);
          }
          return Reflect.apply(target, thisArg, args);
        };
        var setRequestHeaderHandler = {
          apply: setRequestHeaderWrapper
        };
        thisArg.setRequestHeader = new Proxy(thisArg.setRequestHeader, setRequestHeaderHandler);
        var responseHeaderWrapper = function responseHeaderWrapper(target, thisArg, args) {
          var forgedRequest = forgedRequests.get(thisArg);
          if (forgedRequest) {
            return Reflect.apply(target, forgedRequest, args);
          }
          return Reflect.apply(target, thisArg, args);
        };
        var responseHeaderHandler = {
          apply: responseHeaderWrapper
        };
        thisArg.getResponseHeader = new Proxy(thisArg.getResponseHeader, responseHeaderHandler);
        thisArg.getAllResponseHeaders = new Proxy(thisArg.getAllResponseHeaders, responseHeaderHandler);
      }
      return Reflect.apply(target, thisArg, args);
    };
    var sendWrapper = function sendWrapper(target, thisArg, args) {
      if (!matchedXhrRequests.has(thisArg)) {
        return Reflect.apply(target, thisArg, args);
      }
      var forgedRequest = new XMLHttpRequest;
      forgedRequest.withCredentials = thisArg.withCredentials;
      forgedRequest.addEventListener("readystatechange", (function() {
        if (forgedRequest.readyState !== 4) {
          return;
        }
        var {readyState: readyState, response: response, responseText: responseText, responseURL: responseURL, responseXML: responseXML, status: status, statusText: statusText} = forgedRequest;
        var content = responseText || response;
        if (typeof content !== "string") {
          return;
        }
        var patternRegexp = pattern === "*" ? /(\n|.)*/ : toRegExp(pattern);
        var isPatternFound = pattern === "*" || patternRegexp.test(content);
        var responseContent = content;
        if (isPatternFound) {
          if (shouldLogContent) {
            logMessage(source, `Original text content: ${content}`);
          }
          responseContent = content.replace(patternRegexp, replacement);
          if (shouldLogContent) {
            logMessage(source, `Modified text content: ${responseContent}`);
          }
        }
        Object.defineProperties(thisArg, {
          readyState: {
            value: readyState,
            writable: false
          },
          responseURL: {
            value: responseURL,
            writable: false
          },
          responseXML: {
            value: responseXML,
            writable: false
          },
          status: {
            value: status,
            writable: false
          },
          statusText: {
            value: statusText,
            writable: false
          },
          response: {
            value: responseContent,
            writable: false
          },
          responseText: {
            value: responseContent,
            writable: false
          }
        });
        forgedRequests.set(thisArg, forgedRequest);
        setTimeout((function() {
          var stateEvent = new Event("readystatechange");
          thisArg.dispatchEvent(stateEvent);
          var loadEvent = new ProgressEvent("load");
          thisArg.dispatchEvent(loadEvent);
          var loadEndEvent = new ProgressEvent("loadend");
          thisArg.dispatchEvent(loadEndEvent);
        }), 1);
        if (isPatternFound) {
          hit(source);
        }
      }));
      nativeOpen.apply(forgedRequest, [ xhrData.method, xhrData.url ]);
      var collectedHeaders = xhrRequestHeaders.get(thisArg) || [];
      collectedHeaders.forEach((function(header) {
        var name = header[0];
        var value = header[1];
        forgedRequest.setRequestHeader(name, value);
      }));
      xhrRequestHeaders.delete(thisArg);
      matchedXhrRequests.delete(thisArg);
      try {
        Reflect.apply(nativeSend, forgedRequest, args);
      } catch (_unused) {
        return Reflect.apply(target, thisArg, args);
      }
      return undefined;
    };
    var openHandler = {
      apply: openWrapper
    };
    var sendHandler = {
      apply: sendWrapper
    };
    XMLHttpRequest.prototype.open = new Proxy(XMLHttpRequest.prototype.open, openHandler);
    XMLHttpRequest.prototype.send = new Proxy(XMLHttpRequest.prototype.send, sendHandler);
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
  function objectToString(t) {
    return t && "object" == typeof t ? isEmptyObject(t) ? "{}" : Object.entries(t).map((function(t) {
      var n = t[0], e = t[1], o = e;
      return e instanceof Object && (o = `{ ${objectToString(e)} }`), `${n}:"${o}"`;
    })).join(" ") : String(t);
  }
  function matchRequestProps(e, t, r) {
    if ("" === t || "*" === t) return true;
    var a, s = parseMatchProps(t);
    if (isValidParsedData(s)) {
      var n = getMatchPropsData(s);
      a = Object.keys(n).every((function(e) {
        var t = n[e], a = r[e];
        return Object.prototype.hasOwnProperty.call(r, e) && "string" == typeof a && (null == t ? void 0 : t.test(a));
      }));
    } else logMessage(e, `Invalid parameter: ${t}`), a = false;
    return a;
  }
  function getXhrData(r, t, a, e, n) {
    return {
      method: r,
      url: t,
      async: a,
      user: e,
      password: n
    };
  }
  function getMatchPropsData(t) {
    var a = {};
    return Object.keys(t).forEach((function(c) {
      a[c] = toRegExp(t[c]);
    })), a;
  }
  function getRequestProps() {
    return [ "url", "method", "headers", "body", "credentials", "cache", "redirect", "referrer", "referrerPolicy", "integrity", "keepalive", "signal", "mode" ];
  }
  function isValidParsedData(t) {
    return Object.values(t).every((function(t) {
      return isValidStrPattern(t);
    }));
  }
  function parseMatchProps(e) {
    var r = {};
    return e.split(" ").forEach((function(e) {
      var n = e.indexOf(":"), i = e.slice(0, n);
      if (function(e) {
        return getRequestProps().includes(e);
      }(i)) {
        var s = e.slice(n + 1);
        r[i] = s;
      } else r.url = e;
    })), r;
  }
  function isValidStrPattern(t) {
    try {
      return toRegExp(t), !0;
    } catch (t) {
      return false;
    }
  }
  function isEmptyObject(t) {
    return 0 === Object.keys(t).length && !t.prototype;
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    trustedReplaceXhrResponse.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "trusted-replace-xhr-response", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
