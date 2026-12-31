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
const numbers = pickRules({"hosts":{"codingnepalweb.com":[0],"superpsx.com":[1],"tempmail.ninja":[2]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [[".adsbygoogle","data-ad-status","unfilled"],["div.Hello-adguard[style]","style","display: flex; gap: 2em; max-width: 789px;"],["ins.adsbygoogle","data-ad-status","unfilled"]];
const run = function trustedSetAttr(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function trustedSetAttr(source, selector, attr) {
    var value = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "";
    if (!selector || !attr) {
      return;
    }
    if (!isValidSelector(selector)) {
      logMessage(source, `Invalid selector arg: '${selector}'`);
      return;
    }
    if (!isValidAttributeName(attr)) {
      logMessage(source, `Invalid attribute name: '${attr}'`);
      return;
    }
    var loggedFailedElems = new WeakSet;
    var applyAttr = function applyAttr() {
      setAttributeBySelector(source, selector, attr, value, defaultAttributeSetter, loggedFailedElems);
    };
    applyAttr();
    observeDOMChanges(applyAttr, true);
  }
  function setAttributeBySelector(t, e, l, o) {
    var a = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : defaultAttributeSetter, n = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : new WeakSet, r = document.querySelectorAll(e);
    if (0 !== r.length) {
      var i = false;
      r.forEach((function(e) {
        try {
          a(e, l, o) && (i = !0);
        } catch (a) {
          n.has(e) || (n.add(e), logMessage(t, [ `Failed to set [${l}="${o}"] to element:`, e ], false, false));
        }
      })), i && hit(t);
    }
  }
  function observeDOMChanges(t) {
    var e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1], n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [], i = new MutationObserver(throttle((function() {
      disconnect();
      try {
        t();
      } finally {
        connect();
      }
    }), 20)), connect = function connect() {
      n.length > 0 ? i.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: e,
        attributeFilter: n
      }) : i.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: e
      });
    }, disconnect = function disconnect() {
      i.disconnect();
    };
    connect();
  }
  function isValidSelector(e) {
    try {
      return document.createDocumentFragment().querySelector(e), !0;
    } catch (e) {
      return false;
    }
  }
  function isValidAttributeName(t) {
    try {
      return document.createAttribute(t), !0;
    } catch (t) {
      return false;
    }
  }
  function defaultAttributeSetter(t, e, r) {
    return t.getAttribute(e) !== r && (t.setAttribute(e, r), true);
  }
  function logMessage(e, o) {
    var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], a = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3], {name: n, verbose: g} = e;
    if (r || g) {
      var i = console.log;
      a ? i(`${n}: ${o}`) : Array.isArray(o) ? i(`${n}:`, ...o) : i(`${n}:`, o);
    }
  }
  function throttle(n, t) {
    var r, e = false, _wrapper9 = function _wrapper() {
      for (var o = arguments.length, u = new Array(o), f = 0; f < o; f++) u[f] = arguments[f];
      e ? r = u : (n(...u), e = true, setTimeout((function() {
        e = false, r && (_wrapper9(...r), r = null);
      }), t));
    };
    return _wrapper9;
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
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    trustedSetAttr.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "trusted-set-attr", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
