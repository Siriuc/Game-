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
const numbers = pickRules({"hosts":{"ewrc.cz":[0],"fastpic.org":[1,2,3],"limetorrents.fun":[4],"limetorrents.net":[4],"limetorrents.org":[4],"limetorrents.store":[4],"proceedflow.info":[5],"rr4farmtrof.com":[6],"seturl.in":[7],"tikfap.app":[5],"wispbyte.com":[8]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["/adblock-detected"],["/^(?!(?:https?:\\/\\/)?(?:.{1,10}\\.)?fastpic\\.org).*/"],["location.href"],["/\\/cz\\/r\\.php/"],["searchnova"],["/click?key="],["?ft_client_block=1"],["ey43.com"],["disable-adblocker"]];
const run = function preventNavigation(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function preventNavigation(source, urlPattern) {
    var nav = window.navigation;
    if (!nav) {
      return;
    }
    var currentUrlKeyword = "location.href";
    var shouldLog = typeof urlPattern === "undefined";
    var pattern = null;
    if (urlPattern === currentUrlKeyword) {
      pattern = window.location.href;
    } else if (typeof urlPattern === "string") {
      pattern = toRegExp(urlPattern);
    }
    var shouldPrevent = function shouldPrevent(patternUrl, url) {
      if (!patternUrl) {
        return false;
      }
      if (typeof patternUrl === "string") {
        return url === patternUrl;
      }
      return patternUrl.test(url);
    };
    nav.addEventListener("navigate", (function(event) {
      var _event$destination;
      var destinationURL = event === null || event === void 0 || (_event$destination = event.destination) === null || _event$destination === void 0 ? void 0 : _event$destination.url;
      if (!destinationURL) {
        return;
      }
      if (shouldLog) {
        hit(source);
        logMessage(source, `Navigating to: ${destinationURL}`);
        return;
      }
      if (shouldPrevent(pattern, destinationURL)) {
        event.preventDefault();
        hit(source);
        logMessage(source, `Blocked navigation to: ${destinationURL}`);
      }
    }));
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
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    preventNavigation.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "prevent-navigation", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
