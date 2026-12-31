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
const numbers = pickRules({"hosts":{"aawweb.beauty":[0],"ahaonline.cz":[1],"aktuality.sk":[1],"aktualne.cz":[1],"antiyoutuber.cz":[1],"auto.ru":[2],"avito.ru":[2],"baby.ru":[2],"blesk.cz":[1],"businessman.ru":[2],"centrum.cz":[1],"cnews.cz":[1],"colourxh.site":[0],"dni.ru":[2],"dzen.ru":[2],"e1.ru":[2],"e15.cz":[1],"echo.msk.ru":[2],"expres.cz":[1],"extra.cz":[1],"fb.ru":[2],"fights.cz":[1],"forexpf.ru":[2],"fullxh.com":[0],"galleryxh.site":[0],"gismeteo.by":[2],"gismeteo.kz":[2],"gismeteo.md":[2],"gismeteo.ru":[2],"gorodrabot.ru":[2],"idnes.cz":[1],"infoniac.ru":[2],"interxh.site":[0],"it-tehnik.ru":[2],"kakprosto.ru":[2],"karaoketexty.cz":[1],"kinopoisk.ru":[2],"liveinternet.ru":[2],"mathb-ege.sdamgia.ru":[2],"megaxh.com":[0],"metro.cz":[1],"mk.ru":[2],"mobilmania.cz":[1],"nkj.ru":[2],"novinky.cz":[1,3],"ohotniki.ru":[2],"oko-planet.su":[2],"openxh.com":[0],"openxh1.com":[0],"otzovik.com":[2],"razlozhi.ru":[2],"sdamgia.ru":[2],"seexh.com":[0],"seznamzpravy.cz":[3],"sport.cz":[1],"stripchat.com":[0],"super.cz":[1],"syl.ru":[2],"televizeseznam.cz":[1],"tiscali.cz":[1],"tr.myxh.today":[0],"tr.usbxh.life":[0],"valuexh.life":[0],"vz.ru":[2],"xhaccess.com":[0],"xhadult2.com":[0],"xhadult3.com":[0],"xhamster.com":[0],"xhamster.desi":[0],"xhamster.one":[0],"xhamster1.desi":[0],"xhamster10.com":[0],"xhamster12.com":[0],"xhamster13.*":[0],"xhamster14.com":[0],"xhamster15.com":[0],"xhamster16.*":[0],"xhamster17.*":[0],"xhamster18.*":[0],"xhamster18.desi":[0],"xhamster19.com":[0],"xhamster19.desi":[0],"xhamster2.com":[0],"xhamster2.desi":[0],"xhamster20.desi":[0],"xhamster22.com":[0],"xhamster27.com":[0],"xhamster3.*":[0],"xhamster3.com":[0],"xhamster4.desi":[0],"xhamster40.com":[0],"xhamster42.desi":[0],"xhamster43.desi":[0],"xhamster44.desi":[0],"xhamster46.desi":[0],"xhamster5.desi":[0],"xhamster7.com":[0],"xhamster8.com":[0],"xhamster9.com":[0],"xhamsterporno.mx":[0],"xhbig.com":[0],"xhbranch5.com":[0],"xhchannel.com":[0],"xhdate.world":[0],"xhlease.world":[0],"xhmoon5.com":[0],"xhofficial.com":[0],"xhopen.com":[0],"xhplanet2.com":[0],"xhplus.live":[0],"xhspot.com":[0],"xhtotal.com":[0],"xhtree.com":[0],"xhvid.com":[0],"xhwebsite.com":[0],"xhwebsite2.com":[0],"xhwide1.com":[0],"xhwide2.com":[0],"xhwide5.com":[0],"yandex.*":[2],"yapx.ru":[4],"zive.cz":[1]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["video_view_count"],["/^adb$|adb\\.key|^[a-z]{5,11}$/"],["/blcrm|bltsr|zmFQeXtI|JPIqApiY|computer/"],["qusnyQusny"],["adblock_state"]];
const run = function removeCookie(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function removeCookie(source, match) {
    var matchRegexp = toRegExp(match);
    var removeCookieFromHost = function removeCookieFromHost(cookieName, hostName) {
      var cookieSpec = `${cookieName}=`;
      var domain1 = `; domain=${hostName}`;
      var domain2 = `; domain=.${hostName}`;
      var path = "; path=/";
      var expiration = "; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      document.cookie = cookieSpec + expiration;
      document.cookie = cookieSpec + domain1 + expiration;
      document.cookie = cookieSpec + domain2 + expiration;
      document.cookie = cookieSpec + path + expiration;
      document.cookie = cookieSpec + domain1 + path + expiration;
      document.cookie = cookieSpec + domain2 + path + expiration;
      hit(source);
    };
    var rmCookie = function rmCookie() {
      document.cookie.split(";").forEach((function(cookieStr) {
        var pos = cookieStr.indexOf("=");
        if (pos === -1) {
          return;
        }
        var cookieName = cookieStr.slice(0, pos).trim();
        if (!matchRegexp.test(cookieName)) {
          return;
        }
        var hostParts = document.location.hostname.split(".");
        for (var i = 0; i <= hostParts.length - 1; i += 1) {
          var hostName = hostParts.slice(i).join(".");
          if (hostName) {
            removeCookieFromHost(cookieName, hostName);
          }
        }
      }));
    };
    rmCookie();
    window.addEventListener("beforeunload", rmCookie);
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
    removeCookie.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "remove-cookie", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
