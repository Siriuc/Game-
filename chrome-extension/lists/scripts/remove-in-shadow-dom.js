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
const numbers = pickRules({"hosts":{"microsoftstart.msn.com":[0],"ntp.msn.com":[1,0,2]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["msft-info-pane-slide[class^=\"title-ad-\"], msn-info-pane-panel[id=\"tab_panel_undefined\"], msn-info-pane-tab[id=\"tab_undefined\"]"],["cs-responsive-card[id^=\"nativead-peekriver-\"]"],["fluent-design-system-provider > #infopane > [id^=\"tab_\"][id$=\"undefined\"], fluent-design-system-provider > #infopane > [id^=\"tab\"][id*=\"_nativead-\"]","msft-feed-layout"]];
const run = function removeInShadowDom(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function removeInShadowDom(source, selector, baseSelector) {
    if (!Element.prototype.attachShadow) {
      return;
    }
    if (!isValidSelector(selector)) {
      logMessage(source, `Invalid selector arg: '${selector}'`);
      return;
    }
    if (baseSelector && !isValidSelector(baseSelector)) {
      logMessage(source, `Invalid baseSelector arg: '${baseSelector}'`);
      return;
    }
    var removeElement = function removeElement(targetElement) {
      targetElement.remove();
    };
    var loggedFailedElems = new WeakSet;
    var removeHandler = function removeHandler() {
      var hostElements = findBaseHostElements(baseSelector);
      var _loop = function _loop() {
        var isRemoved = false;
        var {targets: targets, innerHosts: innerHosts} = pierceShadowDom(selector, hostElements);
        targets.forEach((function(targetEl) {
          try {
            removeElement(targetEl);
            isRemoved = true;
          } catch (_unused) {
            if (!loggedFailedElems.has(targetEl)) {
              loggedFailedElems.add(targetEl);
              logMessage(source, [ "Failed to remove element:", targetEl ], false, false);
            }
          }
        }));
        if (isRemoved) {
          hit(source);
        }
        hostElements = innerHosts;
      };
      while (hostElements.length !== 0) {
        _loop();
      }
    };
    removeHandler();
    observeDOMChanges(removeHandler, true);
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
  function isValidSelector(e) {
    try {
      return document.createDocumentFragment().querySelector(e), !0;
    } catch (e) {
      return false;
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
  function findHostElements(o) {
    var n = [];
    o && o.querySelectorAll("*").forEach((function(o) {
      o.shadowRoot && n.push(o);
    }));
    return n;
  }
  function findBaseHostElements(n) {
    if (!n) return findHostElements(document.documentElement);
    var e = new Set, t = null;
    return document.querySelectorAll(n).forEach((function(n) {
      n.shadowRoot ? e.add(n) : t && t.contains(n) || (t = n, findHostElements(n).forEach((function(n) {
        return e.add(n);
      })));
    })), Array.from(e);
  }
  function pierceShadowDom(e, t) {
    var c = [], l = [];
    t.forEach((function(t) {
      var o = t.querySelectorAll(e);
      c = c.concat([].slice.call(o));
      var r = t.shadowRoot, a = r.querySelectorAll(e);
      c = c.concat([].slice.call(a)), l.push(findHostElements(r));
    }));
    var o = flatten(l);
    return {
      targets: c,
      innerHosts: o
    };
  }
  function flatten(r) {
    var n = [];
    r.forEach((function(r) {
      return n.push(r);
    }));
    for (var t = []; n.length; ) {
      var u = n.pop();
      Array.isArray(u) ? u.forEach((function(r) {
        return n.push(r);
      })) : t.push(u);
    }
    return t.reverse();
  }
  function throttle(n, t) {
    var r, e = false, _wrapper6 = function _wrapper() {
      for (var o = arguments.length, u = new Array(o), f = 0; f < o; f++) u[f] = arguments[f];
      e ? r = u : (n(...u), e = true, setTimeout((function() {
        e = false, r && (_wrapper6(...r), r = null);
      }), t));
    };
    return _wrapper6;
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    removeInShadowDom.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "remove-in-shadow-dom", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
