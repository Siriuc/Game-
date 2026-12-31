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
const numbers = pickRules({"hosts":{"chamsko.pl":[0],"dzapk.com":[1],"fantasysports.yahoo.com":[2],"sports.yahoo.com":[2],"tap4porn.cc":[3],"theverge.com":[0],"www.yahoo.com":[4],"wykop.pl":[0]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["head, body","/^$/"],["","location.reload"],["script","loadRecoveryScripts"],["script","popundersPerIP"],["script","error-report"]];
const run = function preventInnerHTML(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function preventInnerHTML(source) {
    var selector = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "";
    var pattern = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "";
    var replacement = arguments.length > 3 ? arguments[3] : undefined;
    var {isInvertedMatch: isInvertedMatch, matchRegexp: matchRegexp} = parseMatchArg(pattern);
    var nativeDescriptor = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML");
    if (nativeDescriptor === undefined) {
      return;
    }
    var shouldPrevent = function shouldPrevent(element, value) {
      if (selector !== "") {
        if (typeof element.matches !== "function") {
          return false;
        }
        try {
          if (element.matches(selector) === false) {
            return false;
          }
        } catch (e) {
          logMessage(source, `prevent-innerHTML: invalid selector "${selector}"`, true);
          return false;
        }
      }
      var patternMatches = matchRegexp.test(String(value));
      return isInvertedMatch ? !patternMatches : patternMatches;
    };
    Object.defineProperty(Element.prototype, "innerHTML", {
      configurable: true,
      enumerable: true,
      get() {
        var value = nativeDescriptor.get ? nativeDescriptor.get.call(this) : nativeDescriptor.value;
        if (replacement !== undefined && shouldPrevent(this, value)) {
          hit(source);
          logMessage(source, "Replaced innerHTML getter value");
          return replacement;
        }
        return value;
      },
      set(value) {
        if (shouldPrevent(this, value)) {
          hit(source);
          logMessage(source, "Prevented innerHTML assignment");
          return;
        }
        if (nativeDescriptor.set) {
          nativeDescriptor.set.call(this, value);
        }
      }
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
  function parseMatchArg(t) {
    var e = !!t && (null == t ? void 0 : t.startsWith("!")), a = e ? t.slice(1) : t;
    return {
      isInvertedMatch: e,
      matchRegexp: toRegExp(a),
      matchValue: a
    };
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    preventInnerHTML.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "prevent-innerHTML", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
