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
const numbers = pickRules({"hosts":{"amcplus.com":[0],"ifc.com":[0]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["prof","/playback/"]];
const run = function removeRequestQueryParameter(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function removeRequestQueryParameter(source, parametersToRemove, urlPattern) {
    if (!parametersToRemove) {
      logMessage(source, "Missing parameters to remove");
      return;
    }
    var urlPatternRegExp = null;
    if (urlPattern) {
      try {
        urlPatternRegExp = toRegExp(urlPattern);
      } catch (e) {
        logMessage(source, `Invalid URL pattern: ${urlPattern}`);
        return;
      }
    }
    var regexpParamsToRemove;
    try {
      if (parametersToRemove.startsWith("/")) {
        regexpParamsToRemove = [ toRegExp(parametersToRemove) ];
      } else {
        var SEPARATOR_MARK = ",";
        var paramsToRemove = splitByNotEscapedDelimiter(parametersToRemove, SEPARATOR_MARK);
        regexpParamsToRemove = paramsToRemove.map((function(param) {
          return toRegExp(param);
        }));
      }
    } catch (e) {
      logMessage(source, `Invalid parameter pattern: ${parametersToRemove}`);
      return;
    }
    var removeParams = function removeParams(url) {
      try {
        var modified = false;
        var urlObj = new URL(url, window.location.origin);
        var paramNames = Array.from(urlObj.searchParams.keys());
        paramNames.forEach((function(paramName) {
          var shouldRemove = regexpParamsToRemove.some((function(regex) {
            regex.lastIndex = 0;
            return regex.test(paramName);
          }));
          if (shouldRemove) {
            urlObj.searchParams.delete(paramName);
            modified = true;
          }
        }));
        if (modified) {
          hit(source);
          return urlObj.toString();
        }
      } catch (e) {
        logMessage(source, `Cannot remove query parameters from URL: ${url}`);
      }
      return url;
    };
    var xhrWrapper = function xhrWrapper(target, thisArg, argumentsList) {
      var urlArg = argumentsList[1];
      if (!urlArg) {
        return Reflect.apply(target, thisArg, argumentsList);
      }
      var url;
      if (typeof urlArg === "string") {
        url = urlArg;
      } else if (urlArg instanceof URL) {
        url = urlArg.toString();
      } else {
        return Reflect.apply(target, thisArg, argumentsList);
      }
      if (urlPatternRegExp && !urlPatternRegExp.test(url)) {
        return Reflect.apply(target, thisArg, argumentsList);
      }
      var newUrl = removeParams(url);
      argumentsList[1] = newUrl;
      return Reflect.apply(target, thisArg, argumentsList);
    };
    var fetchWrapper = function fetchWrapper(target, thisArg, argumentsList) {
      var requestUrl = {
        url: "",
        type: ""
      };
      var urlArg = argumentsList[0];
      if (!urlArg) {
        return Reflect.apply(target, thisArg, argumentsList);
      }
      if (typeof urlArg === "string") {
        requestUrl.url = urlArg;
        requestUrl.type = "string";
      } else if (urlArg instanceof URL) {
        requestUrl.url = urlArg.toString();
        requestUrl.type = "string";
      } else if (urlArg instanceof Request) {
        requestUrl.url = urlArg.url;
        requestUrl.type = "request";
      }
      if (!requestUrl.url) {
        return Reflect.apply(target, thisArg, argumentsList);
      }
      if (urlPatternRegExp && !urlPatternRegExp.test(requestUrl.url)) {
        return Reflect.apply(target, thisArg, argumentsList);
      }
      var newUrl = removeParams(requestUrl.url);
      if (newUrl === requestUrl.url) {
        return Reflect.apply(target, thisArg, argumentsList);
      }
      if (requestUrl.type === "string") {
        argumentsList[0] = newUrl;
      } else if (requestUrl.type === "request") {
        var originalRequest = argumentsList[0];
        argumentsList[0] = new Request(newUrl, originalRequest);
      }
      return Reflect.apply(target, thisArg, argumentsList);
    };
    var xhrHandler = {
      apply: xhrWrapper
    };
    var fetchHandler = {
      apply: fetchWrapper
    };
    window.XMLHttpRequest.prototype.open = new Proxy(window.XMLHttpRequest.prototype.open, xhrHandler);
    window.fetch = new Proxy(window.fetch, fetchHandler);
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
  function splitByNotEscapedDelimiter(t, n) {
    for (var e = [], i = "", g = 0; g < t.length; ) {
      if ("\\" === t[g] && g + 1 < t.length) if (t.substring(g + 1, g + 1 + n.length) === n) {
        i += n, g += 1 + n.length;
        continue;
      }
      t.substring(g, g + n.length) === n ? (e.push(i), i = "", g += n.length) : (i += t[g], 
      g += 1);
    }
    return e.push(i), e;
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
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    removeRequestQueryParameter.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "remove-request-query-parameter", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
