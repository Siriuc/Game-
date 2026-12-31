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
const numbers = pickRules({"hosts":{"4runner6g.com":[0],"broncosportforum.com":[0],"echo24.de":[0],"f150gen14.com":[0],"f150lightningforum.com":[0],"gumtree.com":[0],"jeepgladiatorforum.com":[0],"jlwranglerforums.com":[0],"macanevowners.com":[0],"mavericktruckclub.com":[0],"slateforums.com":[0],"taycanforum.com":[0],"thenation.com":[0],"theverge.com":[0],"watchnow7.space":[1],"xdownloaderz.com":[2]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["Promise","error-report.com"],["Promise","0===e.offsetHeight"],["Promise","pagead2.googlesyndication.com"]];
const run = function preventConstructor(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function preventConstructor(source, constructorName, argumentsMatch) {
    if (!constructorName) {
      return;
    }
    var nativeConstructor = window[constructorName];
    if (typeof nativeConstructor !== "function") {
      logMessage(source, `"${constructorName}" is not a function`);
      return;
    }
    var parseArgumentsMatchAsArray = function parseArgumentsMatchAsArray(input) {
      if (!input) {
        return null;
      }
      if (input.trim().startsWith("[") && input.trim().endsWith("]")) {
        try {
          var parsed = JSON.parse(input);
          if (Array.isArray(parsed)) {
            return parsed.map((function(p) {
              return String(p);
            }));
          }
          logMessage(source, "Invalid argumentsMatch: not an array");
          return null;
        } catch (e) {
          logMessage(source, `Invalid JSON in argumentsMatch: ${input}`);
          return null;
        }
      }
      return null;
    };
    var arrayArgPatterns = parseArgumentsMatchAsArray(argumentsMatch);
    var isMatchingSuspended = false;
    var handlerWrapper = function handlerWrapper(target, args, newTarget) {
      if (isMatchingSuspended) {
        return Reflect.construct(target, args, newTarget);
      }
      isMatchingSuspended = true;
      var shouldPrevent = false;
      if (!argumentsMatch) {
        shouldPrevent = true;
      } else if (arrayArgPatterns !== null) {
        shouldPrevent = true;
        for (var i = 0; i < arrayArgPatterns.length; i += 1) {
          var pattern = arrayArgPatterns[i];
          if (pattern === "*") {
            continue;
          }
          if (i >= args.length) {
            var msg = `Pattern expects argument at position ${i}, but constructor called with ${args.length} arguments`;
            logMessage(source, msg);
            shouldPrevent = false;
            break;
          }
          var arg = args[i];
          var argStr = void 0;
          if (typeof arg === "function") {
            argStr = arg.toString();
          } else if (typeof arg === "object" && arg !== null) {
            try {
              argStr = JSON.stringify(arg);
            } catch (e) {
              argStr = String(arg);
            }
          } else {
            argStr = String(arg);
          }
          var patternRegexp = toRegExp(pattern);
          if (!patternRegexp.test(argStr)) {
            shouldPrevent = false;
            break;
          }
        }
      } else {
        var firstArg = args[0];
        var firstArgStr;
        if (typeof firstArg === "function") {
          firstArgStr = firstArg.toString();
        } else if (typeof firstArg === "object" && firstArg !== null) {
          try {
            firstArgStr = JSON.stringify(firstArg);
          } catch (e) {
            firstArgStr = String(firstArg);
          }
        } else {
          firstArgStr = String(firstArg);
        }
        var argumentsMatchRegexp = toRegExp(argumentsMatch);
        shouldPrevent = argumentsMatchRegexp.test(firstArgStr);
      }
      if (!shouldPrevent) {
        isMatchingSuspended = false;
        return Reflect.construct(target, args, newTarget);
      }
      hit(source);
      try {
        var result = Reflect.construct(target, [ noopFunc ], newTarget);
        isMatchingSuspended = false;
        return result;
      } catch (e) {
        isMatchingSuspended = false;
        return Object.create(target.prototype || null);
      }
    };
    var constructorHandler = {
      construct: handlerWrapper,
      get(target, prop, receiver) {
        if (prop === "toString") {
          return Function.prototype.toString.bind(target);
        }
        return Reflect.get(target, prop, receiver);
      }
    };
    window[constructorName] = new Proxy(nativeConstructor, constructorHandler);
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
  function logMessage(e, o) {
    var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], a = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3], {name: n, verbose: g} = e;
    if (r || g) {
      var i = console.log;
      a ? i(`${n}: ${o}`) : Array.isArray(o) ? i(`${n}:`, ...o) : i(`${n}:`, o);
    }
  }
  function noopFunc() {}
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    preventConstructor.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "prevent-constructor", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
