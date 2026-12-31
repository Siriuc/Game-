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
const numbers = pickRules({"hosts":{"3ivi.com":[0],"4kfilm.click":[1],"4kfilm.online":[1],"apkmirror.com":[2],"aszdziennik.pl":[3],"av01.*":[4],"bankier.pl":[5],"bestofkinopoisk.com":[0],"blackwoodacademy.org":[6],"cbssports.com":[7],"criollasx.com":[8],"cryptednews.space":[6],"crypto-radio.eu":[6],"czasbajki.pl":[9],"dadhero.pl":[3],"disk.yandex.*":[10,11],"dmax.de":[12],"drezka.pl":[0],"e1.ru":[13],"fapality.com":[14],"fileq.games":[15],"flymaterez.net":[0],"game8.jp":[5],"gamestar.hu":[16],"gazeta.pl":[17],"getsubs.cc":[18],"gg.deals":[19],"gizmodo.com":[20],"go.gets4link.com":[21],"hdrezka-home.tv":[0],"hdrezka-sex-city.net":[0],"hdrezka.ag":[0],"hdrezka.club":[0],"hdrezka.cm":[0],"hdrezka.co":[0],"hdrezka.fans":[0],"hdrezka.in":[0],"hdrezka.inc":[0],"hdrezka.kim":[0],"hdrezka.la":[0],"hdrezka.me":[0],"hdrezka.name":[0],"hdrezka.pl":[0],"hdrezka.rest":[0],"hdrezka.sh":[0],"hdrezka.site":[0],"hdrezka.today":[0],"hdrezka.tv":[0],"hdrezka.vip":[0],"hdrezka.website":[0],"hdrezka19139.org":[0],"hdrezka1twwpb.org":[0],"hdrezka2tepnm.org":[0],"hdrezka2vmmty.org":[0],"hdrezka720dhh.org":[0],"hdrezka8bdhtq.org":[0],"hdrezka9bsbhq.org":[0],"hdrezka9fmskj.org":[0],"hdrezkaonline.com":[0],"hdrezkayou.com":[0],"hello-rezka.tv":[0],"history.com":[22],"i-loadzone.com":[23],"innpoland.pl":[3],"interia.pl":[24],"jamieoliver.com":[25],"javbake.com":[26],"javcensored.net":[26],"kinopub.me":[0],"kvk.pub":[0],"laptrinhx.com":[27],"link.paid4link.com":[28],"livebasah.eu.org":[29],"mag.relax.by":[30],"mamadu.pl":[3],"me-qr.com":[31],"mentalfloss.com":[32],"meta-ratings.kz":[33],"metaratings.by":[33],"metaratings.ru":[33],"mmo13.ru":[34],"modern-family-lostfilm.net":[35],"motorpage.ru":[36],"natemat.pl":[3],"oceantech.xyz":[37],"omnirezka.tv":[0],"p4link.com":[37],"paid4.link":[38],"paid4file.com":[28],"pcgamebenchmark.com":[39],"pilot.wp.pl":[5],"player.pl":[5],"pomponik.pl":[24],"punisher-hdrezka.net":[0],"rezka-ag.net":[0],"rezka-tv.org":[0],"rezka-ua.co":[0],"rezka-ua.in":[0],"rezka-ua.org":[0],"rezka-ua.pub":[0],"rezka-ua.tv":[0],"rezka.ag":[0],"rezka.fi":[0],"rezka.si":[0],"rezka.space":[0],"rezkery.com":[0],"rezkify.com":[0],"rp.pl":[40],"sbs.com.au":[41],"sc2tv.ru":[42],"seattletimes.com":[5],"secure.goskippy.com":[5],"seoliv.com":[6],"shopthemedetector.com":[43],"slideshare.net":[44],"smaker.pl":[24],"sms24.info":[45,46,47],"sms24.me":[45,46,47],"softpedia.com":[48],"soranews24.com":[49],"sports.ru":[50],"standby-rezka.tv":[0],"starkroboticsfrc.com":[6],"sxyporn.org":[51],"sxyprn.com":[51],"tempo.co":[52],"theportugalnews.com":[53],"tiktokcounter.net":[6],"tochka.by":[54],"tportal.hr":[55],"trafficcardinal.com":[56],"tvn24.pl":[5],"tysol.pl":[57],"usingenglish.com":[58],"velo.outsideonline.com":[59],"videostar.pl":[5],"vod.pl":[5],"wykop.pl":[60],"xvideos.com":[61],"xvideos2.com":[61]},"where":[{"domain":"rezka","rules":[0]}],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["active-brand","body"],["have-brand","div.have-brand"],["disabled","a.downloadButton.disabled"],["belka-top--active|screening_wallpaper|adslot--tapeta","body[class]"],["vjs-hidden",".vjs-control-bar"],["async-hide","html"],["is-hidden","#checkclick"],["Skybox--minHeight","html"],["with-happy",".video-list-content"],["kHidden","#kFinal"],["has-right-direct","#app > .public__root.has-right-direct"],["has-fullscreen-banner",".public__root"],["block-user",".block-user"],["_branding","div[class*=\"-wrapper\"]"],["popfire"],["hidden","button[class^=\"download-button-\"]"],["have-ad","body.have-ad"],["c-section--lifestyle--apart",".l-main > .c-section--lifestyle.c-section--lifestyle--apart"],["volatile","a.btn"],["with-top-feature|with-top-feature-backdrop","body"],["dld-cta__link","","stay"],["get-link","a.btn-success.get-link[target=\"_blank\"]"],["has-ad-top|has-ad-right",".m-gallery-overlay.has-ad-top.has-ad-right"],["js-ilz-ads-popup","a[data-ilz-download-url]"],["body__ad-spons--desktop-ph|body__ad-spons--mobile-ph|body__ad-spons--collapsed","body[class*=\"body__ad-spons--\"]"],["has-leaderboard-ad","header#main-header.has-leaderboard-ad"],["adstrick",".adstrick"],["post-ads",".post-content.post-ads"],["get-link","a.get-link[target=\"_blank\"]"],["xepo_ads","body"],["b-global-branding","html"],["d-none","#goBtn.d-none"],["af-ad-loaded",".afg-section.af-ad-loaded"],["MatchCarousel-module-scss-module__WcuM7G__hasBranding"],["bnr","#page.bnr"],["branded","body"],["noscroll","body.noscroll"],["get-link","a[class='btn btn-success btn-lg get-link'][target='_blank']"],["get-link","a.ybtn.get-link[target=\"_blank\"]"],["sp-message-open","html.sp-message-open"],["-top-bar-advert|-top-bar-advert-mobile|-top-bar-advert-desktop|-top-bar-advert-logged-mobile|-top-bar-advert-unlogged-mobile|-top-bar-advert-logged-desktop|-top-bar-advert-unlogged-desktop","[class*=\"header\"][class*=\"-top-bar-advert-\"]"],["ad-controls",".bitmovinplayer-container.ad-controls"],["body--brranding","peka-app > div.body--brranding"],["withmsg","nav#topNav"],["disabled","#progress-bar"],["preloader",".preloader"],["placeholder-content",".placeholder-content"],["placeholder",".placeholder:not(span[class=\"placeholder\"]:empty)","complete"],["have_pline"],["hidden_share","div[id^=\"post-\"]"],["branding_dfp"],["js-pop"],["whead-banner",".whead-banner"],["has-sliding-banner","body.has-sliding-banner"],["brand",".l-section.brand"],["advertisingActive","div.gpElement.hasSidebarBanner"],["desktop-branding-bg","body"],["section-opt","#main-content .section-opt"],["hasad",".content"],["c-main-header__nav--prestitial",".c-main-header__nav"],["screening","body.screening"],["has-banner","#page > #main > #profile-title"]];
const run = function removeClass(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function removeClass(source, classNames, selector) {
    var applying = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "asap stay";
    if (!classNames) {
      return;
    }
    classNames = classNames.split(/\s*\|\s*/);
    var selectors = selector ? [ selector ] : classNames.map((function(className) {
      return `.${CSS.escape(className)}`;
    }));
    var invalidSelector = selectors.find((function(s) {
      return !isValidSelector(s);
    }));
    if (invalidSelector !== undefined) {
      logMessage(source, `Invalid selector arg: '${invalidSelector}'`);
      return;
    }
    var loggedFailedElems = new WeakSet;
    var removeClassHandler = function removeClassHandler() {
      var nodes = new Set;
      selectors.forEach((function(s) {
        var elements = document.querySelectorAll(s);
        for (var i = 0; i < elements.length; i += 1) {
          var element = elements[i];
          nodes.add(element);
        }
      }));
      var removed = false;
      nodes.forEach((function(node) {
        try {
          classNames.forEach((function(className) {
            if (node.classList.contains(className)) {
              node.classList.remove(className);
              removed = true;
            }
          }));
        } catch (_unused) {
          if (!loggedFailedElems.has(node)) {
            loggedFailedElems.add(node);
            logMessage(source, [ "Failed to remove classes from element:", node ], false, false);
          }
        }
      }));
      if (removed) {
        hit(source);
      }
    };
    var CLASS_ATTR_NAME = [ "class" ];
    var flags = parseFlags(applying);
    var run = function run() {
      removeClassHandler();
      if (!flags.hasFlag(flags.STAY)) {
        return;
      }
      observeDOMChanges(removeClassHandler, true, CLASS_ATTR_NAME);
    };
    if (flags.hasFlag(flags.ASAP)) {
      if (document.readyState === "loading") {
        window.addEventListener("DOMContentLoaded", removeClassHandler, {
          once: true
        });
      } else {
        removeClassHandler();
      }
    }
    if (document.readyState !== "complete" && flags.hasFlag(flags.COMPLETE)) {
      window.addEventListener("load", run, {
        once: true
      });
    } else if (flags.hasFlag(flags.STAY)) {
      if (!applying.includes(" ")) {
        removeClassHandler();
      }
      observeDOMChanges(removeClassHandler, true, CLASS_ATTR_NAME);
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
  function parseFlags(t) {
    var e = "asap", n = "complete", a = "stay", r = new Set([ e, n, a ]), s = new Set(t.trim().split(" ").filter((function(t) {
      return r.has(t);
    })));
    return {
      ASAP: e,
      COMPLETE: n,
      STAY: a,
      hasFlag: function hasFlag(t) {
        return s.has(t);
      }
    };
  }
  function throttle(n, t) {
    var r, e = false, _wrapper5 = function _wrapper() {
      for (var o = arguments.length, u = new Array(o), f = 0; f < o; f++) u[f] = arguments[f];
      e ? r = u : (n(...u), e = true, setTimeout((function() {
        e = false, r && (_wrapper5(...r), r = null);
      }), t));
    };
    return _wrapper5;
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    removeClass.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "remove-class", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
