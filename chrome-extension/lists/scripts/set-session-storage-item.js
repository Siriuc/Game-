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
const numbers = pickRules({"hosts":{"13tv.co.il":[0],"analust.com":[1],"azmovies.to":[2],"boyfriend.tv":[3],"claudelog.com":[4],"fibwatch.art":[5],"mirchi9.com":[6],"njavtv.com":[7],"pornoxo.com":[8],"ranker.com":[9],"redflix.club":[10],"redflix.co":[10],"redflix.one":[10],"thepointsguy.com":[11],"thisav2.com":[7],"wizzair.com":[12]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["session_view","21"],["poped","1"],["_tcnt","1"],["bnr_schat","true"],["pageVisitCount","5"],["no_ads","1"],["m9_home_lp_ads","1"],["_x_popped","emptyObj"],["bnr_labadena1","true"],["adblocker_pop_shown","true"],["adsDisabled","true"],["exitModal","1"],["bookingSearchAlreadyOpened","true"]];
const run = function setSessionStorageItem(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function setSessionStorageItem(source, key, value) {
    if (typeof key === "undefined") {
      logMessage(source, "Item key should be specified.");
      return;
    }
    var validValue = getLimitedValue(value);
    if (validValue === null) {
      logMessage(source, `Invalid storage item value: '${value}'`);
      return;
    }
    var {sessionStorage: sessionStorage} = window;
    if (validValue === "$remove$") {
      removeStorageItem(source, sessionStorage, key);
    } else {
      setStorageItem(source, sessionStorage, key, validValue);
    }
    hit(source);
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
  function setStorageItem(e, t, s, a) {
    try {
      t.setItem(s, a);
    } catch (t) {
      var o = `Unable to set storage item due to: ${t.message}`;
      logMessage(e, o);
    }
  }
  function removeStorageItem(e, t, o) {
    try {
      if (o.startsWith("/") && (o.endsWith("/") || o.endsWith("/i")) && isValidStrPattern(o)) {
        var r = toRegExp(o);
        Object.keys(t).forEach((function(e) {
          r.test(e) && t.removeItem(e);
        }));
      } else t.removeItem(o);
    } catch (t) {
      var s = `Unable to remove storage item due to: ${t.message}`;
      logMessage(e, s);
    }
  }
  function getLimitedValue(e, n) {
    var r = new Set([ "accept", "accepted", "agree", "all", "allow", "allowed", "approved", "checked", "closed", "decline", "declined", "denied", "deny", "disable", "disabled", "disagree", "disallow", "disapproved", "dismiss", "dismissed", "done", "enable", "enabled", "essential", "f", "false", "forbidden", "forever", "functional", "given", "granted", "hidden", "hide", "mandatory", "n", "necessary", "next", "no", "none", "nonessential", "notaccepted", "off", "ok", "on", "reject", "rejected", "required", "set", "t", "true", "unchecked", "unset", "y", "yes" ]), t = new Set([ "", '""', "[]", "null", "undefined", "{}" ]);
    if ("string" != typeof e) return null;
    if ("emptyArr" === e) return "[]";
    if ("emptyObj" === e) return "{}";
    if ("$remove$" === e) return e;
    var d = /^"(.+)"$/.exec(e), a = d ? d[1] : e, i = a.toLowerCase();
    if (r.has(i)) return e;
    if (t.has(i)) return e;
    if (/^-?\d+$/.test(a)) {
      var s = parseInt(a, 10);
      if (s >= -32767 && s <= 32767) return e;
    }
    return null;
  }
  function isValidStrPattern(t) {
    try {
      return toRegExp(t), !0;
    } catch (t) {
      return false;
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
    setSessionStorageItem.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "set-session-storage-item", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
