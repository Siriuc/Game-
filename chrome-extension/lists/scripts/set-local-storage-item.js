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
const numbers = pickRules({"hosts":{"67movies.*":[0],"67movies.net":[0],"67movies.nl":[0],"aawweb.beauty":[1],"asuracomic.net":[2],"brainly.co.id":[3],"brainly.com":[3],"brainly.com.br":[3],"brainly.in":[3],"brainly.lat":[3],"brainly.ph":[3],"brainly.pl":[3],"brainly.ro":[3],"bypass.city":[4],"cinelove.live":[5],"colourxh.site":[1],"eodev.com":[3],"fullxh.com":[1],"galleryxh.site":[1],"interxh.site":[1],"megaxh.com":[1],"netplayz.top":[5],"noctua.paris":[6],"openxh.com":[1],"openxh1.com":[1],"phantomflix.net":[0],"ravenflix.net":[0],"reelsmunkey.com":[7],"seexh.com":[1],"shows.st":[0],"sovsport.ru":[8],"speedy-links.com":[9],"stripchat.com":[1],"tr.myxh.today":[1],"tr.usbxh.life":[1],"valuexh.life":[1],"vrsumo.com":[10],"walla.co.il":[11,12,13],"xgp.pl":[14],"xhaccess.com":[1],"xhadult2.com":[1],"xhadult3.com":[1],"xhamster.com":[1],"xhamster.desi":[1],"xhamster.one":[1],"xhamster1.desi":[1],"xhamster10.com":[1],"xhamster12.com":[1],"xhamster13.*":[1],"xhamster14.com":[1],"xhamster15.com":[1],"xhamster16.*":[1],"xhamster17.*":[1],"xhamster18.*":[1],"xhamster18.desi":[1],"xhamster19.com":[1],"xhamster19.desi":[1],"xhamster2.com":[1],"xhamster2.desi":[1],"xhamster20.desi":[1],"xhamster22.com":[1],"xhamster27.com":[1],"xhamster3.*":[1],"xhamster3.com":[1],"xhamster4.desi":[1],"xhamster40.com":[1],"xhamster42.desi":[1],"xhamster43.desi":[1],"xhamster44.desi":[1],"xhamster46.desi":[1],"xhamster5.desi":[1],"xhamster7.com":[1],"xhamster8.com":[1],"xhamster9.com":[1],"xhamsterporno.mx":[1],"xhbig.com":[1],"xhbranch5.com":[1],"xhchannel.com":[1],"xhdate.world":[1],"xhlease.world":[1],"xhmoon5.com":[1],"xhofficial.com":[1],"xhopen.com":[1],"xhplanet2.com":[1],"xhplus.live":[1],"xhspot.com":[1],"xhtotal.com":[1],"xhtree.com":[1],"xhvid.com":[1],"xhwebsite.com":[1],"xhwebsite2.com":[1],"xhwide1.com":[1],"xhwide2.com":[1],"xhwide5.com":[1],"zetmoon.live":[15],"znanija.com":[3],"zstream.mov":[16]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["sitePrefs","false"],["popseen","true"],["showInterstitial","false"],["simple-funnel-name","$remove$"],["ads_enabled","false"],["adagda","emptyObj"],["is_vip","true"],["initAds","true"],["hasOpenedPopover","true"],["taboola_user_sync","1"],["offer","2"],["sdfgh45678",""],["__leslieData",""],["__leslie_dynamic",""],["pop_impressions","5"],["fajgklad","1"],["zstream::zlive-notice-dismissed","1"]];
const run = function setLocalStorageItem(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function setLocalStorageItem(source, key, value) {
    if (typeof key === "undefined") {
      logMessage(source, "Item key should be specified.");
      return;
    }
    var validValue = getLimitedValue(value);
    if (validValue === null) {
      logMessage(source, `Invalid storage item value: '${value}'`);
      return;
    }
    var {localStorage: localStorage} = window;
    if (validValue === "$remove$") {
      removeStorageItem(source, localStorage, key);
    } else {
      setStorageItem(source, localStorage, key, validValue);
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
    setLocalStorageItem.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "set-local-storage-item", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
