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
const numbers = pickRules({"hosts":{"aawweb.beauty":[0],"brightestgames.com":[1],"colourxh.site":[0],"fullxh.com":[0],"galleryxh.site":[0],"greatandhra.com":[2,3],"igroutka.ru":[4],"interxh.site":[0],"megaxh.com":[0],"openxh.com":[0],"openxh1.com":[0],"seexh.com":[0],"stripchat.com":[0],"tr.myxh.today":[0],"tr.usbxh.life":[0],"valuexh.life":[0],"xhaccess.com":[0],"xhadult2.com":[0],"xhadult3.com":[0],"xhamster.com":[0],"xhamster.desi":[0],"xhamster.one":[0],"xhamster1.desi":[0],"xhamster10.com":[0],"xhamster12.com":[0],"xhamster13.*":[0],"xhamster14.com":[0],"xhamster15.com":[0],"xhamster16.*":[0],"xhamster17.*":[0],"xhamster18.*":[0],"xhamster18.desi":[0],"xhamster19.com":[0],"xhamster19.desi":[0],"xhamster2.com":[0],"xhamster2.desi":[0],"xhamster20.desi":[0],"xhamster22.com":[0],"xhamster27.com":[0],"xhamster3.*":[0],"xhamster3.com":[0],"xhamster4.desi":[0],"xhamster40.com":[0],"xhamster42.desi":[0],"xhamster43.desi":[0],"xhamster44.desi":[0],"xhamster46.desi":[0],"xhamster5.desi":[0],"xhamster7.com":[0],"xhamster8.com":[0],"xhamster9.com":[0],"xhamsterporno.mx":[0],"xhbig.com":[0],"xhbranch5.com":[0],"xhchannel.com":[0],"xhdate.world":[0],"xhlease.world":[0],"xhmoon5.com":[0],"xhofficial.com":[0],"xhopen.com":[0],"xhplanet2.com":[0],"xhplus.live":[0],"xhspot.com":[0],"xhtotal.com":[0],"xhtree.com":[0],"xhvid.com":[0],"xhwebsite.com":[0],"xhwebsite2.com":[0],"xhwide1.com":[0],"xhwide2.com":[0],"xhwide5.com":[0],"xnxx.fit":[5],"xxx18.uno":[6]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["pShow","true"],["_bafg","1"],["garb","1"],["sosh","true"],["afg","1"],["clicked","1"],["hasShownPromo","true"]];
const run = function setCookieReload(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function setCookieReload(source, name, value) {
    var path = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "/";
    var domain = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : "";
    var validValue = getLimitedValue(value);
    if (validValue === null) {
      logMessage(source, `Invalid cookie value: '${value}'`);
      return;
    }
    if (isCookieSetWithValue(document.cookie, name, validValue)) {
      return;
    }
    if (!isValidCookiePath(path)) {
      logMessage(source, `Invalid cookie path: '${path}'`);
      return;
    }
    if (!document.location.origin.includes(domain)) {
      logMessage(source, `Cookie domain not matched by origin: '${domain}'`);
      return;
    }
    var cookieToSet = serializeCookie(name, validValue, path, domain, false);
    if (!cookieToSet) {
      logMessage(source, "Invalid cookie name or value");
      return;
    }
    document.cookie = cookieToSet;
    hit(source);
    if (isCookieSetWithValue(document.cookie, name, validValue)) {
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
  function getLimitedValue(e, n) {
    var r = new Set([ "accept", "accepted", "agree", "all", "allow", "allowed", "approved", "checked", "closed", "decline", "declined", "denied", "deny", "disable", "disabled", "disagree", "disallow", "disapproved", "dismiss", "dismissed", "done", "enable", "enabled", "essential", "f", "false", "forbidden", "forever", "functional", "given", "granted", "hidden", "hide", "mandatory", "n", "necessary", "next", "no", "none", "nonessential", "notaccepted", "off", "ok", "on", "reject", "rejected", "required", "set", "t", "true", "unchecked", "unset", "y", "yes" ]);
    if ("string" != typeof e) return null;
    if ("emptyArr" === e) return "[]";
    if ("emptyObj" === e) return "{}";
    if ("$remove$" === e) return null;
    var d = /^"(.+)"$/.exec(e), a = d ? d[1] : e, i = a.toLowerCase();
    if (r.has(i)) return e;
    if (/^-?\d+$/.test(a)) {
      var s = parseInt(a, 10);
      if (s >= -32767 && s <= 32767) return e;
    }
    return null;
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
  function getCookiePath(t) {
    return "/" === t ? "path=/" : "";
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    setCookieReload.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "set-cookie-reload", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
