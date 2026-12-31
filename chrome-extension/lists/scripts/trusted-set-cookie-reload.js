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
const numbers = pickRules({"hosts":{"hardgif.com":[0],"sex-videos.xyz":[1,2],"sexvideos.*":[1,2],"xxx-sex.fun":[1,2]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["clickedAlready","1"],["clckcnt","1"],["clicked","1"]];
const run = function trustedSetCookieReload(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function trustedSetCookieReload(source, name, value) {
    var offsetExpiresSec = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "";
    var path = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : "/";
    var domain = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : "";
    if (typeof name === "undefined") {
      logMessage(source, "Cookie name should be specified");
      return;
    }
    if (typeof value === "undefined") {
      logMessage(source, "Cookie value should be specified");
      return;
    }
    if (isCookieSetWithValue(document.cookie, name, value)) {
      return;
    }
    var parsedValue = parseKeywordValue(value);
    if (!isValidCookiePath(path)) {
      logMessage(source, `Invalid cookie path: '${path}'`);
      return;
    }
    if (!document.location.origin.includes(domain)) {
      logMessage(source, `Cookie domain not matched by origin: '${domain}'`);
      return;
    }
    var cookieToSet = serializeCookie(name, parsedValue, path, domain, false);
    if (!cookieToSet) {
      logMessage(source, "Invalid cookie name or value");
      return;
    }
    if (offsetExpiresSec) {
      var parsedOffsetMs = getTrustedCookieOffsetMs(offsetExpiresSec);
      if (!parsedOffsetMs) {
        logMessage(source, `Invalid offsetExpiresSec value: ${offsetExpiresSec}`);
        return;
      }
      var expires = Date.now() + parsedOffsetMs;
      cookieToSet += `; expires=${new Date(expires).toUTCString()}`;
    }
    document.cookie = cookieToSet;
    hit(source);
    var cookieValueToCheck = parseCookieString(document.cookie)[name];
    if (isCookieSetWithValue(document.cookie, name, cookieValueToCheck)) {
      window.location.reload();
    }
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
  function isCookieSetWithValue(e, r, t) {
    var n = /\$(?:currentISODate|currentDate|now)\$/g, u = "string" == typeof t ? t.match(n) : null, i = null;
    if (u) {
      var a = t.split(n).map((function(e, r) {
        var t = u[r];
        return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + (t ? function(e) {
          switch (e) {
           case "$now$":
            return `(\\d{${`${Date.now()}`.length}})`;

           case "$currentDate$":
            return "(\\w{3} \\w{3} \\d{2} \\d{4} \\d{2}:\\d{2}:\\d{2} GMT[+-]\\d{4}(?: \\([^)]*\\))?)";

           case "$currentISODate$":
            return "(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z)";

           default:
            return "";
          }
        }(t) : "");
      })).join("");
      i = new RegExp(`^${a}$`);
    }
    return e.split(";").some((function(e) {
      var n = e.indexOf("=");
      if (-1 === n) return false;
      var u = e.slice(0, n).trim(), a = e.slice(n + 1).trim();
      if (r !== u) return false;
      if (i) {
        var c = i.exec(a);
        if (null === c) return false;
        var d = Date.now();
        return c.slice(1).every((function(e) {
          return (/^\d+$/.test(e) ? parseInt(e, 10) : new Date(e).getTime()) > d - 864e5;
        }));
      }
      return t === a;
    }));
  }
  function serializeCookie(e, o, i) {
    var n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "", t = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
    if (!t && `${o}`.includes(";") || e.includes(";")) return null;
    var r = `${e}=${t ? encodeURIComponent(o) : o}`;
    if (e.startsWith("__Host-")) return r += "; path=/; secure", n && console.debug(`Domain value: "${n}" has been ignored, because is not allowed for __Host- prefixed cookies`), 
    r;
    var s = getCookiePath(i);
    return s && (r += `; ${s}`), e.startsWith("__Secure-") && (r += "; secure"), n && (r += `; domain=${n}`), 
    r;
  }
  function isValidCookiePath(n) {
    return "/" === n || "none" === n;
  }
  function getTrustedCookieOffsetMs(e) {
    var r;
    if ("1year" === e) r = 31536e3; else if ("1day" === e) r = 86400; else if (r = Number.parseInt(e, 10), 
    Number.isNaN(r)) return null;
    return 1e3 * r;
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
  function parseCookieString(i) {
    var r = i.split(";"), n = {};
    return r.forEach((function(i) {
      var r, t = "", e = i.indexOf("=");
      -1 === e ? r = i.trim() : (r = i.slice(0, e).trim(), t = i.slice(e + 1)), n[r] = t || null;
    })), n;
  }
  function getCookiePath(t) {
    return "/" === t ? "path=/" : "";
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    trustedSetCookieReload.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "trusted-set-cookie-reload", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
