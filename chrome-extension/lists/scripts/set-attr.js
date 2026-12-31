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
const numbers = pickRules({"hosts":{"apkmoddone.com":[0],"getsubs.cc":[1],"i-loadzone.com":[2],"panel.freemcserver.net":[3],"slickdeals.net":[4],"soranews24.com":[5]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [[".adsbygoogle","data-ad-status","0"],["a.btn[href][data-href^=\"/get_\"]","href","[data-href]"],["a[data-ilz-download-url]","href","[data-ilz-download-url]"],["body","data-adb","false"],["button.coupon__action.clickout","data-no-cookie","1"],["img[data-sco-src]","src","[data-sco-src]"]];
const run = function setAttr(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function setAttr(source, selector, attr) {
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
    var allowedValues = [ "true", "false" ];
    var shouldCopyValue = value.startsWith("[") && value.endsWith("]") && isValidAttributeName(value.slice(1, -1));
    var isValidValue = value.length === 0 || !nativeIsNaN(parseInt(value, 10)) && parseInt(value, 10) >= 0 && parseInt(value, 10) <= 32767 || allowedValues.includes(value.toLowerCase());
    if (!shouldCopyValue && !isValidValue) {
      logMessage(source, `Invalid attribute value provided: '${convertTypeToString(value)}'`);
      return;
    }
    var attributeHandler;
    if (shouldCopyValue) {
      var loggedMissingSourceElems = new WeakSet;
      attributeHandler = function attributeHandler(elem, attr, value) {
        var valueToCopy = elem.getAttribute(value.slice(1, -1));
        var isChanged = defaultAttributeSetter(elem, attr, String(valueToCopy));
        if (valueToCopy === null) {
          if (!loggedMissingSourceElems.has(elem)) {
            loggedMissingSourceElems.add(elem);
            logMessage(source, `No element attribute found to copy value from: ${value}`);
          }
        } else {
          loggedMissingSourceElems.delete(elem);
        }
        return isChanged;
      };
    }
    var loggedFailedElems = new WeakSet;
    var applyAttr = function applyAttr() {
      setAttributeBySelector(source, selector, attr, value, attributeHandler, loggedFailedElems);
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
  function nativeIsNaN(N) {
    return (Number.isNaN || window.isNaN)(N);
  }
  function convertTypeToString(n) {
    return void 0 === n ? "undefined" : "object" == typeof n ? null === n ? "null" : objectToString(n) : String(n);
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
    var r, e = false, _wrapper7 = function _wrapper() {
      for (var o = arguments.length, u = new Array(o), f = 0; f < o; f++) u[f] = arguments[f];
      e ? r = u : (n(...u), e = true, setTimeout((function() {
        e = false, r && (_wrapper7(...r), r = null);
      }), t));
    };
    return _wrapper7;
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
    setAttr.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "set-attr", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
