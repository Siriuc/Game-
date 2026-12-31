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
const numbers = pickRules({"hosts":{"abczdrowie.pl":[0,1],"autocentrum.pl":[0,1],"autokult.pl":[0,1],"benchmark.pl":[0,1],"dobreprogramy.pl":[0,1],"dzieckopoznan.pl":[0,1],"fotoblogia.pl":[0,1],"genialne.pl":[0,1],"historiapoznania.pl":[0,1],"ipolska24.pl":[0,1],"jastrzabpost.pl":[0,1],"kafeteria.pl":[0,1],"kielce112.pl":[0,1],"kikar.co.il":[2,3,4,5,6,7,8,9],"kurierostrowiecki.pl":[0,1],"lovelifestyle.pl":[0,1],"lublinnews.pl":[0,1],"marketing-zone.pl":[0,1],"money.pl":[0,1],"o2.pl":[0,1],"ostrowiec24.info":[0,1],"panoramaplock.pl":[0,1],"parenting.pl":[0,1],"pcformat.pl":[0,1],"polygamia.pl":[0,1],"pudelek.pl":[0,1],"pysznosci.pl":[0,1],"so-magazyn.pl":[0,1],"sportpoznan.pl":[0,1],"staszownews.pl":[0,1],"telefan24.pl":[0,1],"wirtualnemedia.pl":[0,1],"wp.pl":[0,1],"wplatform.media":[0,1],"zdrowienews.pl":[0,1]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["Object.keys","slots"],["Object.entries","*.slots"],["Object.entries","*","300x600"],["Object.entries","*","650x80"],["Object.entries","*","970x60"],["Object.entries","*","970x100"],["Object.entries","*","970x200"],["Object.entries","*","970x300"],["Object.entries","*","970x600"],["Object.entries","*","1530x1001"]];
const run = function trustedPruneInboundObject(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function trustedPruneInboundObject(source, functionName, propsToRemove, requiredInitialProps) {
    var stack = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : "";
    if (!functionName) {
      return;
    }
    var nativeObjects = {
      nativeStringify: window.JSON.stringify
    };
    var {base: base, prop: prop} = getPropertyInChain(window, functionName);
    if (!base || !prop || typeof base[prop] !== "function") {
      var message = `${functionName} is not a function`;
      logMessage(source, message);
      return;
    }
    var prunePaths = getPrunePath(propsToRemove);
    var requiredPaths = getPrunePath(requiredInitialProps);
    var methodOwner = getMethodOwner(base, prop);
    var objectWrapper = function objectWrapper(target, thisArg, args) {
      if (methodOwner !== base && thisArg !== base) {
        return Reflect.apply(target, thisArg, args);
      }
      var data = args[0];
      if (typeof data === "object") {
        data = jsonPruner(source, data, prunePaths, requiredPaths, stack, nativeObjects);
        args[0] = data;
      }
      return Reflect.apply(target, thisArg, args);
    };
    var objectHandler = {
      apply: objectWrapper
    };
    methodOwner[prop] = new Proxy(methodOwner[prop], objectHandler);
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
  function matchStackTrace(e, t) {
    if (!e || "" === e) return true;
    var r = backupRegExpValues();
    if (shouldAbortInlineOrInjectedScript(e, t)) return r.length && r[0] !== RegExp.$1 && restoreRegExpValues(r), 
    true;
    var n = toRegExp(e), a = t.split("\n").slice(2).map((function(e) {
      return e.trim();
    })).join("\n");
    return r.length && r[0] !== RegExp.$1 && restoreRegExpValues(r), getNativeRegexpTest().call(n, a);
  }
  function getPropertyInChain(e, r) {
    var n = r.indexOf(".");
    if (-1 === n) return {
      base: e,
      prop: r
    };
    var i = r.slice(0, n);
    if (null === e) return {
      base: e,
      prop: i,
      chain: r
    };
    var t = e[i];
    return r = r.slice(n + 1), (e instanceof Object || "object" == typeof e) && isEmptyObject(e) || null === t ? {
      base: e,
      prop: i,
      chain: r
    } : void 0 !== t ? getPropertyInChain(t, r) : (Object.defineProperty(e, i, {
      configurable: true
    }), {
      base: e,
      prop: i,
      chain: r
    });
  }
  function getMethodOwner(t, e) {
    try {
      if ("undefined" != typeof Storage && t instanceof Storage && !Object.prototype.hasOwnProperty.call(t, e)) return Storage.prototype;
    } catch (t) {}
    return t;
  }
  function getWildcardPropertyInChain(r, e) {
    var a = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [], t = arguments.length > 4 ? arguments[4] : void 0, o = e.indexOf(".");
    if (-1 === o) {
      if ("*" === e || "[]" === e) {
        for (var n in r) if (Object.prototype.hasOwnProperty.call(r, n)) if (void 0 !== t) {
          var s = r[n];
          "string" == typeof s && t instanceof RegExp ? t.test(s) && i.push({
            base: r,
            prop: n
          }) : s === t && i.push({
            base: r,
            prop: n
          });
        } else i.push({
          base: r,
          prop: n
        });
      } else if (void 0 !== t) {
        var p = r[e];
        "string" == typeof p && t instanceof RegExp ? t.test(p) && i.push({
          base: r,
          prop: e
        }) : r[e] === t && i.push({
          base: r,
          prop: e
        });
      } else i.push({
        base: r,
        prop: e
      });
      return i;
    }
    var c = e.slice(0, o);
    if ("[]" === c && Array.isArray(r) || "*" === c && r instanceof Object || "[-]" === c && Array.isArray(r) || "{-}" === c && r instanceof Object) {
      var f = e.slice(o + 1), y = Object.keys(r);
      if ("{-}" === c || "[-]" === c) {
        var h = Array.isArray(r) ? "array" : "object";
        return ("{-}" !== c || "object" !== h) && ("[-]" !== c || "array" !== h) || y.forEach((function(e) {
          var a = r[e];
          isKeyInObject(a, f, t) && i.push({
            base: r,
            prop: e
          });
        })), i;
      }
      y.forEach((function(e) {
        getWildcardPropertyInChain(r[e], f, a, i, t);
      }));
    }
    Array.isArray(r) && r.forEach((function(r) {
      void 0 !== r && getWildcardPropertyInChain(r, e, a, i, t);
    }));
    var d = r[c];
    return e = e.slice(o + 1), void 0 !== d && getWildcardPropertyInChain(d, e, a, i, t), 
    i;
  }
  function logMessage(e, o) {
    var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], a = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3], {name: n, verbose: g} = e;
    if (r || g) {
      var i = console.log;
      a ? i(`${n}: ${o}`) : Array.isArray(o) ? i(`${n}:`, ...o) : i(`${n}:`, o);
    }
  }
  function isPruningNeeded(r, t, n, e, i, a, o) {
    if (!t) return false;
    var f, {nativeStringify: c} = a, u = n.map((function(r) {
      return r.path;
    })), g = e.map((function(r) {
      return r.path;
    }));
    if (0 === u.length && g.length > 0) {
      var s = c(t);
      if (toRegExp(g.join("")).test(s)) {
        var v = "";
        try {
          v = String((new Error).stack || "");
        } catch (r) {}
        return logJsonContent(r, t, c, v), f = false;
      }
    }
    if (i) {
      var h = "", p = false;
      try {
        h = String((new Error).stack || ""), p = !0;
      } catch (r) {}
      if (!p || !matchStackTrace(i, h)) return f = false;
    }
    for (var l, d = [ ".*.", "*.", ".*", ".[].", "[].", ".[]" ], _loop = function _loop() {
      var r = g[y], n = r.split(".").pop(), e = d.some((function(t) {
        return r.includes(t);
      })), i = getWildcardPropertyInChain(t, r, e);
      if (!i.length) return {
        v: f = false
      };
      f = !e;
      for (var a = 0; a < i.length; a += 1) {
        var o = "string" == typeof n && void 0 !== i[a].base[n];
        f = e ? o || f : o && f;
      }
    }, y = 0; y < g.length; y += 1) if (l = _loop()) return l.v;
    return f;
  }
  function jsonPruner(e, r, t, n, a, i, o) {
    var {nativeStringify: s} = i;
    if (0 === t.length && 0 === n.length) {
      var l = "";
      try {
        l = String((new Error).stack || "");
      } catch (e) {}
      return logJsonContent(e, r, s, l), r;
    }
    try {
      if (!1 === isPruningNeeded(e, r, t, n, a, i, o)) return r;
      t.forEach((function(t) {
        for (var n = t.path, a = t.value, i = getWildcardPropertyInChain(r, n, !0, [], a), o = i.length - 1; o >= 0; o -= 1) {
          var s = i[o];
          if (void 0 !== s && s.base) if (hit(e), Array.isArray(s.base)) try {
            var l = Number(s.prop);
            if (Number.isNaN(l)) continue;
            s.base.splice(l, 1);
          } catch (e) {
            console.error("Error while deleting array element", e);
          } else delete s.base[s.prop];
        }
      }));
    } catch (r) {
      logMessage(e, getThrownValueMessage(r));
    }
    return r;
  }
  function getPrunePath(t) {
    var r = ".[=].";
    if ("string" == typeof t && void 0 !== t && "" !== t) {
      var e = function(t) {
        for (var e = [], n = "", i = 0, a = false, s = false; i < t.length; ) {
          var u = t[i];
          if (a) n += u, "\\" === u ? s = !s : ("/" !== u || s || (a = false), s = false), 
          i += 1; else {
            if (" " === u || "\n" === u || "\t" === u || "\r" === u || "\f" === u || "\v" === u) {
              for (;i < t.length && /\s/.test(t[i]); ) i += 1;
              "" !== n && (e.push(n), n = "");
              continue;
            }
            if (t.startsWith(r, i)) {
              if (n += r, "/" === t[i += 5]) {
                a = true, s = false, n += "/", i += 1;
                continue;
              }
              continue;
            }
            n += u, i += 1;
          }
        }
        return "" !== n && e.push(n), e;
      }(t);
      return e.map((function(t) {
        var e = t.split(r), n = e[0], i = e[1];
        return void 0 !== i ? ("true" === i ? i = true : "false" === i ? i = false : i.startsWith("/") ? i = toRegExp(i) : "string" == typeof i && /^\d+$/.test(i) && (i = parseFloat(i)), 
        {
          path: n,
          value: i
        }) : {
          path: n
        };
      }));
    }
    return [];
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
  function getNativeRegexpTest() {
    var t = Object.getOwnPropertyDescriptor(RegExp.prototype, "test"), e = null == t ? void 0 : t.value;
    if (t && "function" == typeof t.value) return e;
    throw new Error("RegExp.prototype.test is not a function");
  }
  function shouldAbortInlineOrInjectedScript(t, i) {
    var r = "inlineScript", n = "injectedScript", isInlineScript = function isInlineScript(t) {
      return t.includes(r);
    }, isInjectedScript = function isInjectedScript(t) {
      return t.includes(n);
    };
    if (!isInlineScript(t) && !isInjectedScript(t)) return false;
    var e = window.location.href, s = e.indexOf("#");
    -1 !== s && (e = e.slice(0, s));
    var c = i.split("\n").slice(2).map((function(t) {
      return t.trim();
    })).map((function(t) {
      var i, s = /(.*?@)?(\S+)(:\d+)(:\d+)\)?$/.exec(t);
      if (s) {
        var c, l, a = s[2], u = s[3], o = s[4];
        if (null !== (c = a) && void 0 !== c && c.startsWith("(") && (a = a.slice(1)), null !== (l = a) && void 0 !== l && l.startsWith("<anonymous>")) {
          var d;
          a = n;
          var f = void 0 !== s[1] ? s[1].slice(0, -1) : t.slice(0, s.index).trim();
          null !== (d = f) && void 0 !== d && d.startsWith("at") && (f = f.slice(2).trim()), 
          i = `${f} ${a}${u}${o}`.trim();
        } else i = a === e ? `${r}${u}${o}`.trim() : `${a}${u}${o}`.trim();
      } else i = t;
      return i;
    }));
    if (c) for (var l = 0; l < c.length; l += 1) {
      if (isInlineScript(t) && c[l].startsWith(r) && c[l].match(toRegExp(t))) return true;
      if (isInjectedScript(t) && c[l].startsWith(n) && c[l].match(toRegExp(t))) return true;
    }
    return false;
  }
  function isEmptyObject(t) {
    return 0 === Object.keys(t).length && !t.prototype;
  }
  function backupRegExpValues() {
    try {
      for (var r = [], e = 1; e < 10; e += 1) {
        var a = `$${e}`;
        if (!RegExp[a]) break;
        r.push(RegExp[a]);
      }
      return r;
    } catch (r) {
      return [];
    }
  }
  function restoreRegExpValues(e) {
    if (e.length) try {
      var r = "";
      r = 1 === e.length ? `(${e[0]})` : e.reduce((function(e, r, t) {
        return 1 === t ? `(${e}),(${r})` : `${e},(${r})`;
      }));
      var t = new RegExp(r);
      e.toString().replace(t, "");
    } catch (e) {
      var n = `Failed to restore RegExp values: ${e}`;
      console.log(n);
    }
  }
  function isKeyInObject(t, r, e) {
    var n = r.split("."), _check9 = function _check(t, r) {
      if (null == t) return false;
      if (0 === r.length) return void 0 === e || ("string" == typeof t && e instanceof RegExp ? e.test(t) : t === e);
      var n = r[0], i = r.slice(1);
      if ("*" === n || "[]" === n) {
        if (Array.isArray(t)) return t.some((function(t) {
          return _check9(t, i);
        }));
        if ("object" == typeof t && null !== t) return Object.keys(t).some((function(r) {
          return _check9(t[r], i);
        }));
      }
      return !!Object.prototype.hasOwnProperty.call(t, n) && _check9(t[n], i);
    };
    return _check9(t, n);
  }
  function getThrownValueMessage(t) {
    if (null === t || "object" != typeof t && "function" != typeof t) return String(t);
    try {
      var {message: e} = t;
      return "string" == typeof e ? e : "";
    } catch (t) {
      return "";
    }
  }
  function logJsonContent(n, e, o, t) {
    var a, l = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
    try {
      a = o(e, null, 2);
    } catch (n) {
      a = `Content cannot be serialized: ${getThrownValueMessage(n)}`;
    }
    logMessage(n, `${l ? `${l}:\n` : ""}${window.location.hostname}\n${a}\nStack trace:\n${t}`, true), 
    e && "object" == typeof e && logMessage(n, e, true, false);
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    trustedPruneInboundObject.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "trusted-prune-inbound-object", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
