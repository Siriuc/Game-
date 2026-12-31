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
const numbers = pickRules({"hosts":{"tempgmailer.com":[0]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [[]];
const run = function GoogleSyndicationAdsByGoogle(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function GoogleSyndicationAdsByGoogle(source) {
    var css = "height:1px!important;max-height:1px!important;max-width:1px!important;width:1px!important;";
    var statusAttrName = "data-adsbygoogle-status";
    var adStatusAttrName = "data-ad-status";
    var ASWIFT_IFRAME_MARKER = "aswift_";
    var GOOGLE_ADS_IFRAME_MARKER = "google_ads_iframe_";
    var isHitCalled = false;
    var callHit = function callHit() {
      if (!isHitCalled) {
        isHitCalled = true;
        hit(source);
      }
    };
    var getFreeId = function getFreeId(marker) {
      var index = 0;
      while (document.getElementById(`${marker}${index}`)) {
        index += 1;
      }
      return `${marker}${index}`;
    };
    var hasOwnFrame = function hasOwnFrame(adElem, marker) {
      var {children: children} = adElem;
      for (var i = 0; i < children.length; i += 1) {
        var child = children[i];
        if (child.nodeName.toLowerCase() === "iframe" && child.id.startsWith(marker)) {
          return true;
        }
      }
      return false;
    };
    var appendFrame = function appendFrame(adElem, marker, isOwned) {
      var frame = document.createElement("iframe");
      frame.id = getFreeId(marker);
      frame.style = css;
      adElem.appendChild(frame);
      if (isOwned && marker === ASWIFT_IFRAME_MARKER) {
        frame.setAttribute("data-load-complete", "true");
      }
      try {
        var frameWindow = frame.contentWindow;
        var frameBody = frameWindow && frameWindow.document && frameWindow.document.body;
        if (frameBody) {
          frameBody.appendChild(document.createElement("iframe"));
        }
      } catch (e) {}
    };
    var isTakenByAdSense = function isTakenByAdSense(adElem, hasOwnFrames) {
      var status = adElem.getAttribute(statusAttrName);
      if (status === "reserved" || !hasOwnFrames && status === "done") {
        return true;
      }
      var {children: children} = adElem;
      for (var i = 0; i < children.length; i += 1) {
        if (/^aswift_\d+_host$/.test(children[i].id)) {
          return true;
        }
      }
      return false;
    };
    var canAccessTopDocument = function canAccessTopDocument() {
      try {
        return !!window.top && !!window.top.document;
      } catch (e) {
        return false;
      }
    };
    var isAdStatusSet = canAccessTopDocument();
    var setAdStatusLater = function setAdStatusLater(adElem) {
      if (!isAdStatusSet) {
        return;
      }
      setTimeout((function() {
        try {
          if (!adElem.hasAttribute(adStatusAttrName)) {
            adElem.setAttribute(adStatusAttrName, "filled");
          }
        } catch (e) {}
      }), 0);
    };
    var fillPlaceholders = function fillPlaceholders() {
      var adElems = document.querySelectorAll(".adsbygoogle");
      var executed = false;
      for (var i = 0; i < adElems.length; i += 1) {
        var adElem = adElems[i];
        try {
          var hasAswiftIframe = hasOwnFrame(adElem, ASWIFT_IFRAME_MARKER);
          var hasGoogleAdsIframe = hasOwnFrame(adElem, GOOGLE_ADS_IFRAME_MARKER);
          if (!hasAswiftIframe || !hasGoogleAdsIframe) {
            var isOwned = !isTakenByAdSense(adElem, hasAswiftIframe || hasGoogleAdsIframe);
            var previousStatus = adElem.getAttribute(statusAttrName);
            var isMarked = previousStatus !== "done" && previousStatus !== "reserved";
            if (isMarked) {
              adElem.setAttribute(statusAttrName, "done");
            }
            if (!hasAswiftIframe) {
              try {
                appendFrame(adElem, ASWIFT_IFRAME_MARKER, isOwned);
              } catch (e) {
                if (isMarked) {
                  if (previousStatus === null) {
                    adElem.removeAttribute(statusAttrName);
                  } else {
                    adElem.setAttribute(statusAttrName, previousStatus);
                  }
                }
                throw e;
              }
            }
            if (!hasGoogleAdsIframe) {
              appendFrame(adElem, GOOGLE_ADS_IFRAME_MARKER, isOwned);
            }
            if (isOwned) {
              setAdStatusLater(adElem);
            }
            executed = true;
          }
        } catch (e) {}
      }
      if (executed) {
        callHit();
      }
    };
    var isPrerollRequested = false;
    var offeredReward = null;
    var callLater = function callLater(callback) {
      setTimeout(callback, 0);
    };
    var finishAdBreak = function finishAdBreak(adBreak, breakStatus) {
      var breakFormat = "interstitial";
      if (adBreak.type === "reward" || adBreak.type === "preroll") {
        breakFormat = adBreak.type;
      }
      runProtected(adBreak.adBreakDone, [ {
        breakType: adBreak.type,
        breakName: adBreak.name,
        breakFormat: breakFormat,
        breakStatus: breakStatus
      } ]);
    };
    var handleAdBreak = function handleAdBreak(arg) {
      var adBreak = {
        type: arg.type,
        name: arg.name,
        beforeReward: arg.beforeReward,
        beforeAd: arg.beforeAd,
        afterAd: arg.afterAd,
        adViewed: arg.adViewed,
        adBreakDone: arg.adBreakDone
      };
      if (offeredReward) {
        var ignored = offeredReward;
        offeredReward = null;
        callLater((function() {
          return finishAdBreak(ignored, "ignored");
        }));
      }
      if (adBreak.type === "reward" && typeof adBreak.beforeReward === "function") {
        offeredReward = adBreak;
        var showAdFn = function showAdFn() {
          if (offeredReward !== adBreak) {
            return;
          }
          offeredReward = null;
          callLater((function() {
            runProtected(adBreak.beforeAd, []);
            runProtected(adBreak.adViewed, []);
            runProtected(adBreak.afterAd, []);
            finishAdBreak(adBreak, "viewed");
          }));
        };
        runProtected(adBreak.beforeReward, [ showAdFn ]);
        return;
      }
      var breakStatus = "frequencyCapped";
      if (adBreak.type === "preroll") {
        breakStatus = isPrerollRequested ? "invalid" : "frequencyCapped";
        isPrerollRequested = true;
      }
      callLater((function() {
        return finishAdBreak(adBreak, breakStatus);
      }));
    };
    var isPlainObject = function isPlainObject(value) {
      if (value === null || typeof value !== "object") {
        return false;
      }
      var ctor = value.constructor;
      return typeof ctor === "function" && ctor.name === "Object";
    };
    var handlePush = function handlePush(adsbygoogle, arg) {
      var isObject = arg !== null && typeof arg === "object";
      if (isObject && typeof arg.type === "string") {
        handleAdBreak(arg);
        callHit();
      } else if (isObject && (typeof arg.sound === "string" || typeof arg.preloadAdBreaks === "string" || arg.h5AdsConfig !== null && typeof arg.h5AdsConfig === "object")) {
        var {onReady: onReady} = arg;
        callLater((function() {
          return runProtected(onReady, []);
        }));
        callHit();
      } else if (isPlainObject(arg)) {
        for (var _i = 0, _Object$keys = Object.keys(arg); _i < _Object$keys.length; _i++) {
          var key = _Object$keys[_i];
          if (typeof arg[key] === "function") {
            try {
              arg[key].call(adsbygoogle, {});
            } catch (_unused) {}
          }
        }
      }
      var params = isObject ? arg.params : undefined;
      if (params !== null && typeof params === "object" && Object.prototype.hasOwnProperty.call(params, "google_ad_loaded_callback")) {
        runProtected(params.google_ad_loaded_callback, []);
      }
      fillPlaceholders();
    };
    var mock = {
      loaded: true,
      push(arg) {
        if (typeof this.length === "undefined") {
          this.length = 1;
        }
        handlePush(this, arg);
      }
    };
    fillPlaceholders();
    var queue = window.adsbygoogle;
    var isLoaded = !!queue && !!queue.loaded && typeof queue.push === "function" && typeof queue.shift !== "function";
    if (!isLoaded) {
      if (queue && typeof queue.shift === "function") {
        for (var count = 0; count < 20; count += 1) {
          var arg = void 0;
          try {
            if (!(queue.length > 0)) {
              break;
            }
            arg = queue.shift();
          } catch (e) {
            break;
          }
          try {
            handlePush(mock, arg);
          } catch (e) {}
        }
      }
      window.adsbygoogle = mock;
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fillPlaceholders, {
        once: true
      });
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
  function runProtected(t, n, c) {
    if ("function" == typeof t) {
      var e = arguments.length > 2 ? c : null;
      try {
        t.apply(e, n);
      } catch (t) {}
    }
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    GoogleSyndicationAdsByGoogle.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "googlesyndication-adsbygoogle", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
