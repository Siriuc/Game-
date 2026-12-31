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
const numbers = pickRules({"hosts":{"motphimr.io":[0]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["popup-ads-last-shown","$now$"]];
const run = function trustedSetSessionStorageItem(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function trustedSetSessionStorageItem(source, key, value) {
    if (typeof key === "undefined") {
      logMessage(source, "Item key should be specified");
      return;
    }
    if (typeof value === "undefined") {
      logMessage(source, "Item value should be specified");
      return;
    }
    var parsedValue = parseKeywordValue(value);
    var {sessionStorage: sessionStorage} = window;
    setStorageItem(source, sessionStorage, key, parsedValue);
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
  function parseKeywordValue(r) {
    var e = /\$(?:currentISODate|currentDate|now)\$/g;
    if ("string" != typeof r) return r;
    if (-1 === r.search(e)) return r;
    var t = new Date;
    return r.replace(e, (function(r) {
      switch (r) {
       case "$now$":
        return t.getTime().toString();

       case "$currentDate$":
        return t.toString();

       case "$currentISODate$":
        return t.toISOString();

       default:
        return r;
      }
    }));
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    trustedSetSessionStorageItem.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "trusted-set-session-storage-item", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
