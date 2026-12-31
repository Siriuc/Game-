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
const numbers = pickRules({"hosts":{"1flex.ru":[0],"2sub.movie":[1],"apnetv.biz":[2],"aruble.net":[3],"bhadohimusic.in.net":[4],"bleachmyeyes.com":[5],"bzmh.org":[6],"cum.st":[7],"edukaroo.com":[4],"emojipedia.org":[8],"ernax.pro":[9,10,11],"fullformsmarathi.in":[4],"fullpornxxx.net":[12],"g-mh.org":[6],"getav.net":[13],"igay69.com":[14],"mega.nz":[15],"movieapne.biz":[16],"picazor.com":[17],"reelsmunkey.com":[18],"salix.pages.dev":[19],"scrolller.com":[20],"usanowday.com":[4],"videocelebs.net":[5],"watchapne.biz":[16],"watchporn.to":[5],"willow.arlen.icu":[19],"xcadr.online":[5],"xgp.pl":[21]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["__DL_SESSION_9140916","2761123008204"],["yo_player_ad_last_display_at","9999999999999"],["adExpiryTime","1922573520000"],["_interstitial_last","$now$"],["firstClickTimestamp","2747158774108"],["kvsplayer_popunder_open","2000000000000"],["adJumpData","{\"count\":8,\"lastTime\":99999999999999}"],["popunderEpmTimestamp","$now$"],["INTERSTITIAL_AD","$now$"],["bf_promo_dismissed","$now$"],["audible_footer_dismissed","$now$"],["purevpn_interstitial_last","$now$"],["puTSstrpcht","99999999999999"],["popunder_blocked_until","4102444800000"],["t","$now$"],["pra","{\"4\":999999999}"],["adExpiryTime","9000000000000"],["lastAdShown","99999999999999"],["adsTimer","$now$"],["dismissedInfoModals","[{\"id\":\"mirrors-1\",\"timestamp\":99999999999999},{\"id\":\"snowcore-sponsor-1\",\"timestamp\":99999999999999},{\"id\":\"spread-1\",\"timestamp\":99999999999999},{\"id\":\"community-1\",\"timestamp\":99999999999999},{\"id\":\"fun-fact-1\",\"timestamp\":99999999999999},{\"id\":\"fun-fact-2\",\"timestamp\":99999999999999},{\"id\":\"maintenance-2\",\"timestamp\":99999999999999}]"],["SCROLLLER_BETA_1:ADBLOCK_STORAGE","$now$"],["pop_impressions_start","$now$"]];
const run = function trustedSetLocalStorageItem(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function trustedSetLocalStorageItem(source, key, value) {
    if (typeof key === "undefined") {
      logMessage(source, "Item key should be specified");
      return;
    }
    if (typeof value === "undefined") {
      logMessage(source, "Item value should be specified");
      return;
    }
    var parsedValue = parseKeywordValue(value);
    var {localStorage: localStorage} = window;
    setStorageItem(source, localStorage, key, parsedValue);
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
    trustedSetLocalStorageItem.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "trusted-set-local-storage-item", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
