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
const numbers = pickRules({"hosts":{"123telugu.com":[0],"4gay.fans":[1,2],"7mmtv.sx":[3],"ab.nanacdn.com":[4],"abysscdn.com":[4],"abyssplayer.com":[4],"adblockeronstape.me":[5],"adblockplustape.xyz":[6],"adblockstreamtape.*":[5],"adblockstrtape.link":[5],"adblockstrtech.link":[5],"adblocktape.*":[5],"advertape.net":[6],"advertisertape.com":[6],"animeclick.it":[7],"antiadtape.com":[5],"ap7am.com":[8],"asmrfreeplayer.fun":[4],"bombuj.si":[9],"busuu.com":[10],"c.newsnow.co.uk":[11],"c.newsnow.com":[12],"cinejosh.com":[13],"emulatorjs.com":[14],"fastpic.org":[15],"fembedx.top":[4],"filmespi.online":[4],"fxmag.pl":[16],"gaystream.click":[17],"gaystream.pw":[17],"gettapeads.com":[6],"hdsex.org":[18],"hihihaha1.xyz":[4],"hydrax.net":[4],"imagebam.com":[19],"imx.to":[20],"jetvid.top":[4],"kissasian.com.lv":[21],"mov18plus.cloud":[4],"musicbusinessworldwide.com":[22],"nazarickol.com":[4],"newsnow.com":[23],"noblocktape.com":[5],"playembedapi.site":[4],"player-cdn.com":[4],"playhydrax.com":[4],"qiwi.gg":[24,25],"read.amazon.*":[26],"redirect-ads.com":[4],"shavetape.*":[5],"stape.fun":[5],"stapewithadblock.monster":[5],"strcloud.link":[5],"streamadblocker.*":[5],"streamadblockplus.com":[5],"streamtape.*":[6],"streamtapeadblock.*":[5],"streamtapeadblockuser.*":[5],"strtape.cloud":[6],"tapeadsenjoyer.com":[6],"tapeadvertisement.com":[6],"tapeantiads.com":[27],"tapelovesads.org":[6],"tapepops.com":[6],"tapewithadblock.org":[5],"telugu360.com":[28,29],"tpead.net":[6],"truthsocial.com":[30],"tubeload.co":[5],"turbobit.net":[31],"turbobits.cc":[31],"turbobiyt.net":[31],"turbobyt.com":[31],"turbobyte.net":[31],"turbovid.co":[32],"veev.to":[33],"watchadsontape.com":[6]},"where":[{"path":"/interstice-ad","hosts":["americass.net"],"rules":[34]},{"domain":"7tv\\d+\\.com$","rules":[3]},{"path":"/games","hosts":["yandex.*"],"rules":[35,36]}],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["a[aria-label=\"Return to 123telugu home page\"]"],["#overlay a.close"],["span.overlay-close > button.btn-close","","1000"],["div[id^=\"mvspan_\"][id*=\"_s_k_i_p_b\"]","","500"],["body > #player + #overlay"],[".play-overlay","","500"],[".play-overlay, .play-overlay, .play-overlay"],["body > a[target=\"_blank\"] + div.header > a"],["#road-block-direct"],["#players .blink_me_ad > p > font > font","","300"],["button[data-testid=\"advertise_continue\"]","","2500"],[".continue-button"],[".clickthrough-promo-box ~ a.continue-button"],[".landinghead > a"],[".skip-ad","","2000"],["#mainContainer > div.text-center > p[style] > a[href^=\"https://fastpic.org/view/\"]"],["div[class^=\"Ad_skip_button\"]"],[".streams .overlay-close > button","","500"],["#player","","1200"],["a[data-shown=\"inter\"]"],["input[name=\"imgContinue\"]"],[".tab > li[data-tab=\"right-tab-2\"]","","1500"],[".uberad__button","","500"],[".continue-button:not(.is-disabled)"],["button[class^=\"DownloadButton_AdButton\"]","","500"],["button[class^=\"DownloadButton_ButtonSoScraperCanTakeThisName\"]","","500"],[".kw-ads-pagination-button:first-child, .kw-ads-pagination-button:first-child","","1000"],[".play-overlay, .play-overlay","","1000"],[".skip_ad_custom"],["#go-home"],["div[data-testid=\"modal\"] button[data-testid=\"close-modal\"]:has(+ div[data-type=\"ad\"])"],["a#no-thanks-btn"],["#vplayer[onclick=\"Code()\"] .vjs-big-play-button"],[".wwc-play-button > .bc-content > .wc-play, .wwc-play-button > .bc-content > .wc-play"],[".row > a.btn-link"],["div[data-testid=\"adv-fullscreen-container\"] div[data-testid=\"adv-fullscreen-closeButton\"]","","5000"],[".play-app div.promo-popup__close"]];
const run = function trustedClickElement(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function trustedClickElement(source, selectors) {
    var extraMatch = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "";
    var delay = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : NaN;
    var reload = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : "";
    var observerTimeoutSec = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : NaN;
    if (!selectors) {
      return;
    }
    var SHADOW_COMBINATOR = " >>> ";
    var SELECTORS_DELIMITER = ",";
    var parsedSelectors = splitSelectors(selectors, SELECTORS_DELIMITER).filter((function(selector) {
      return !isEmptySelector(selector);
    }));
    if (parsedSelectors.length === 0) {
      logMessage(source, `Invalid selector arg: '${selectors}'`);
      return;
    }
    var selectorParts = new Map;
    parsedSelectors.forEach((function(selector) {
      selectorParts.set(selector, splitSelectors(selector, SHADOW_COMBINATOR));
    }));
    var getSelectorParts = function getSelectorParts(selector) {
      return selectorParts.get(selector);
    };
    for (var i = 0; i < parsedSelectors.length; i += 1) {
      var selectorError = getShadowSelectorError(getSelectorParts(parsedSelectors[i]));
      if (selectorError !== null) {
        logMessage(source, `Invalid selector arg: '${parsedSelectors[i]}', ${selectorError}`);
        return;
      }
    }
    var DEFAULT_OBSERVER_TIMEOUT_SEC = 10;
    var THROTTLE_DELAY_MS = 20;
    var STATIC_CLICK_DELAY_MS = 150;
    var STATIC_RELOAD_DELAY_MS = 500;
    var COOKIE_MATCH_MARKER = "cookie:";
    var LOCAL_STORAGE_MATCH_MARKER = "localStorage:";
    var TEXT_MATCH_MARKER = "containsText:";
    var CLICK_TYPE_MATCH_MARKER = "clickType:";
    var CLICK_TYPE_NATIVE = "native";
    var IS_TRUSTED_MATCH_MARKER = "isTrusted:";
    var IS_TRUSTED_MATCH_REGEXP = /^!?isTrusted:/;
    var IS_TRUSTED_ALL = "all";
    var RELOAD_ON_FINAL_CLICK_MARKER = "reloadAfterClick";
    var COOKIE_STRING_DELIMITER = ";";
    var COLON = ":";
    var EXTRA_MATCH_DELIMITER = /(,\s*){1}(?=!?cookie:|!?localStorage:|containsText:|clickType:|!?isTrusted:)/;
    var sleep = function sleep(delayMs) {
      return new Promise((function(resolve) {
        setTimeout(resolve, delayMs);
      }));
    };
    var closedShadowRoots = new WeakMap;
    var bridgeObservers = new Set;
    var isBridgingShadowRoots = true;
    var disconnectBridgeObservers = function disconnectBridgeObservers() {
      isBridgingShadowRoots = false;
      bridgeObservers.forEach((function(obs) {
        return obs.disconnect();
      }));
      bridgeObservers.clear();
    };
    var observerTimeoutMs = DEFAULT_OBSERVER_TIMEOUT_SEC * 1e3;
    if (observerTimeoutSec) {
      var parsedTimeout = Number(observerTimeoutSec);
      if (!Number.isInteger(parsedTimeout) || parsedTimeout <= 0) {
        logMessage(source, `Passed observer timeout '${observerTimeoutSec}' is invalid`);
        return;
      }
      observerTimeoutMs = parsedTimeout * 1e3;
    }
    var parsedDelayMs;
    if (delay) {
      parsedDelayMs = Number(delay);
      if (!Number.isInteger(parsedDelayMs) || parsedDelayMs < 0) {
        logMessage(source, `Passed delay '${delay}' is invalid`);
        return;
      }
      if (parsedDelayMs >= observerTimeoutMs) {
        var message = `Passed delay '${delay}' is bigger than ${observerTimeoutMs} ms`;
        logMessage(source, message);
        return;
      }
    }
    var canClick = !parsedDelayMs;
    var cookieMatches = [];
    var localStorageMatches = [];
    var textMatches = "";
    var clickType = "";
    var isAllSpoofed = false;
    var isInvertedMatchCookie = false;
    var isInvertedMatchLocalStorage = false;
    if (extraMatch) {
      var parsedExtraMatch = extraMatch.split(EXTRA_MATCH_DELIMITER).map((function(matchStr) {
        return matchStr.trim();
      }));
      parsedExtraMatch.forEach((function(matchStr) {
        if (matchStr.includes(COOKIE_MATCH_MARKER)) {
          var {isInvertedMatch: isInvertedMatch, matchValue: matchValue} = parseMatchArg(matchStr);
          isInvertedMatchCookie = isInvertedMatch;
          var cookieMatch = matchValue.replace(COOKIE_MATCH_MARKER, "");
          cookieMatches.push(cookieMatch);
        }
        if (matchStr.includes(LOCAL_STORAGE_MATCH_MARKER)) {
          var {isInvertedMatch: _isInvertedMatch, matchValue: _matchValue} = parseMatchArg(matchStr);
          isInvertedMatchLocalStorage = _isInvertedMatch;
          var localStorageMatch = _matchValue.replace(LOCAL_STORAGE_MATCH_MARKER, "");
          localStorageMatches.push(localStorageMatch);
        }
        if (matchStr.includes(TEXT_MATCH_MARKER)) {
          var {matchValue: _matchValue2} = parseMatchArg(matchStr);
          var textMatch = _matchValue2.replace(TEXT_MATCH_MARKER, "");
          textMatches = textMatch;
        }
        if (matchStr.includes(CLICK_TYPE_MATCH_MARKER)) {
          var {isInvertedMatch: _isInvertedMatch2, matchValue: _matchValue3} = parseMatchArg(matchStr);
          if (_isInvertedMatch2) {
            logMessage(source, `Passed click type '${matchStr}' is invalid`);
            return;
          }
          var passedClickType = _matchValue3.replace(CLICK_TYPE_MATCH_MARKER, "");
          if (passedClickType !== CLICK_TYPE_NATIVE) {
            logMessage(source, `Passed click type '${passedClickType}' is invalid`);
            return;
          }
          clickType = passedClickType;
        }
        if (IS_TRUSTED_MATCH_REGEXP.test(matchStr)) {
          var {isInvertedMatch: _isInvertedMatch3, matchValue: _matchValue4} = parseMatchArg(matchStr);
          var passedIsTrusted = _matchValue4.replace(IS_TRUSTED_MATCH_MARKER, "");
          if (_isInvertedMatch3 || passedIsTrusted !== IS_TRUSTED_ALL) {
            logMessage(source, `Passed isTrusted value '${matchStr}' is invalid`);
            return;
          }
          isAllSpoofed = true;
        }
      }));
    }
    if (cookieMatches.length > 0) {
      var parsedCookieMatches = parseCookieString(cookieMatches.join(COOKIE_STRING_DELIMITER));
      var parsedCookies = parseCookieString(document.cookie);
      var cookieKeys = Object.keys(parsedCookies);
      if (cookieKeys.length === 0) {
        return;
      }
      var cookiesMatched = Object.keys(parsedCookieMatches).every((function(key) {
        var valueMatch = parsedCookieMatches[key] ? toRegExp(parsedCookieMatches[key]) : null;
        var keyMatch = toRegExp(key);
        return cookieKeys.some((function(cookieKey) {
          keyMatch.lastIndex = 0;
          var keysMatched = keyMatch.test(cookieKey);
          if (!keysMatched) {
            return false;
          }
          if (!valueMatch) {
            return true;
          }
          var parsedCookieValue = parsedCookies[cookieKey];
          if (!parsedCookieValue) {
            return false;
          }
          return valueMatch.test(parsedCookieValue);
        }));
      }));
      var shouldRun = cookiesMatched !== isInvertedMatchCookie;
      if (!shouldRun) {
        return;
      }
    }
    if (localStorageMatches.length > 0) {
      var localStorageMatched = localStorageMatches.every((function(str) {
        var itemValue = window.localStorage.getItem(str);
        return itemValue || itemValue === "";
      }));
      var _shouldRun = localStorageMatched !== isInvertedMatchLocalStorage;
      if (!_shouldRun) {
        return;
      }
    }
    var textMatchRegexp = textMatches ? toRegExp(textMatches) : null;
    var queryElement = function queryElement(selector) {
      return queryShadowSelector(getSelectorParts(selector), document.documentElement, textMatchRegexp, closedShadowRoots);
    };
    var selectorsSequence = parsedSelectors;
    var createElementObj = function createElementObj(element, selector) {
      return {
        element: element || null,
        clicked: false,
        selectorText: selector || null
      };
    };
    var elementsSequence = Array(selectorsSequence.length).fill(createElementObj(null));
    var clickSequenceElement = function clickSequenceElement(elementObj, element) {
      try {
        clickElement(element, clickType);
      } catch (_unused) {
        logMessage(source, `Could not click element: '${elementObj.selectorText}'`);
      }
      elementObj.clicked = true;
    };
    var findAndClickElement = function findAndClickElement(elementObj) {
      try {
        if (!elementObj.selectorText) {
          return;
        }
        var element = queryElement(elementObj.selectorText);
        if (!element) {
          logMessage(source, `Could not find element: '${elementObj.selectorText}'`);
          return;
        }
        clickSequenceElement(elementObj, element);
      } catch (error) {
        logMessage(source, `Could not click element: '${elementObj.selectorText}'`);
      }
    };
    var shouldReloadAfterClick = false;
    var reloadDelayMs = STATIC_RELOAD_DELAY_MS;
    if (reload) {
      var reloadSplit = reload.split(COLON);
      var reloadMarker = reloadSplit[0];
      var reloadValue = reloadSplit[1];
      if (reloadMarker !== RELOAD_ON_FINAL_CLICK_MARKER) {
        logMessage(source, `Passed reload option '${reload}' is invalid`);
        return;
      }
      if (reloadValue) {
        var passedReload = Number(reloadValue);
        if (Number.isNaN(passedReload)) {
          logMessage(source, `Passed reload delay value '${passedReload}' is invalid`);
          return;
        }
        if (passedReload > observerTimeoutMs) {
          logMessage(source, `Passed reload delay value '${passedReload}' is bigger than maximum ${observerTimeoutMs} ms`);
          return;
        }
        reloadDelayMs = passedReload;
      }
      shouldReloadAfterClick = true;
    }
    var canReload = true;
    var clickElementsBySequence = async function clickElementsBySequence() {
      for (var _i = 0; _i < elementsSequence.length; _i += 1) {
        var elementObj = elementsSequence[_i];
        if (_i >= 1) {
          await sleep(STATIC_CLICK_DELAY_MS);
        }
        if (!elementObj.element) {
          break;
        }
        if (!elementObj.clicked) {
          if (elementObj.element.isConnected) {
            clickSequenceElement(elementObj, elementObj.element);
          } else {
            findAndClickElement(elementObj);
          }
        }
        if (!elementObj.clicked) {
          break;
        }
      }
      var allElementsClicked = elementsSequence.every((function(elementObj) {
        return elementObj.clicked === true;
      }));
      if (allElementsClicked) {
        if (shouldReloadAfterClick && canReload) {
          canReload = false;
          setTimeout((function() {
            window.location.reload();
          }), reloadDelayMs);
        }
        hit(source);
      }
    };
    var handleElement = function handleElement(element, i, selector) {
      var elementObj = createElementObj(element, selector);
      elementsSequence[i] = elementObj;
      if (canClick) {
        clickElementsBySequence();
      }
    };
    var fulfillAndHandleSelectors = function fulfillAndHandleSelectors() {
      var fulfilledSelectors = [];
      selectorsSequence.forEach((function(selector, i) {
        if (!selector) {
          return;
        }
        var element = queryElement(selector);
        if (!element) {
          return;
        }
        handleElement(element, i, selector);
        fulfilledSelectors.push(selector);
      }));
      selectorsSequence = selectorsSequence.map((function(selector) {
        return selector && fulfilledSelectors.includes(selector) ? null : selector;
      }));
      return selectorsSequence;
    };
    var findElements = function findElements(mutations, observer) {
      selectorsSequence = fulfillAndHandleSelectors();
      var allSelectorsFulfilled = selectorsSequence.every((function(selector) {
        return selector === null;
      }));
      if (allSelectorsFulfilled) {
        observer.disconnect();
        disconnectBridgeObservers();
      }
    };
    var initializeMutationObserver = function initializeMutationObserver() {
      var observer = new MutationObserver(throttle(findElements, THROTTLE_DELAY_MS));
      observer.observe(document.documentElement, {
        attributes: true,
        childList: true,
        subtree: true
      });
      setTimeout((function() {
        observer.disconnect();
        disconnectBridgeObservers();
      }), observerTimeoutMs);
    };
    var checkInitialElements = function checkInitialElements() {
      var foundElements = selectorsSequence.every((function(selector) {
        if (!selector) {
          return false;
        }
        var element = queryElement(selector);
        return !!element;
      }));
      if (foundElements) {
        fulfillAndHandleSelectors();
        disconnectBridgeObservers();
      } else {
        initializeMutationObserver();
      }
    };
    if (!spoofClickEventsIsTrusted(isAllSpoofed)) {
      logMessage(source, "Cannot spoof isTrusted of clicks for event listeners, as their hook cannot be installed");
    }
    var hasShadowCombinator = parsedSelectors.some((function(selector) {
      return getSelectorParts(selector).length > 1;
    }));
    if (hasShadowCombinator) {
      var attachShadowWrapper = function attachShadowWrapper(target, thisArg, argumentsList) {
        var shadowRoot = Reflect.apply(target, thisArg, argumentsList);
        if (shadowRoot.mode === "closed") {
          closedShadowRoots.set(thisArg, shadowRoot);
        }
        if (!isBridgingShadowRoots) {
          return shadowRoot;
        }
        var bridgeObserver = new MutationObserver((function(mutations) {
          triggerMainObserver();
          mutations.forEach((function(mutation) {
            bridgeIframeLoads(mutation.addedNodes);
          }));
        }));
        bridgeObserver.observe(shadowRoot, {
          childList: true,
          subtree: true
        });
        bridgeObservers.add(bridgeObserver);
        return shadowRoot;
      };
      var attachShadowHandler = {
        apply: attachShadowWrapper
      };
      var attachShadowHook = new Proxy(window.Element.prototype.attachShadow, attachShadowHandler);
      try {
        window.Element.prototype.attachShadow = attachShadowHook;
      } catch (_unused2) {}
      if (window.Element.prototype.attachShadow !== attachShadowHook) {
        logMessage(source, "Cannot track shadow roots attached later, as attachShadow cannot be hooked");
      }
    }
    checkInitialElements();
    if (parsedDelayMs) {
      setTimeout((function() {
        clickElementsBySequence();
        canClick = true;
      }), parsedDelayMs);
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
  function parseCookieString(i) {
    var r = i.split(";"), n = {};
    return r.forEach((function(i) {
      var r, t = "", e = i.indexOf("=");
      -1 === e ? r = i.trim() : (r = i.slice(0, e).trim(), t = i.slice(e + 1)), n[r] = t || null;
    })), n;
  }
  function throttle(n, t) {
    var r, e = false, _wrapper8 = function _wrapper() {
      for (var o = arguments.length, u = new Array(o), f = 0; f < o; f++) u[f] = arguments[f];
      e ? r = u : (n(...u), e = true, setTimeout((function() {
        e = false, r && (_wrapper8(...r), r = null);
      }), t));
    };
    return _wrapper8;
  }
  function logMessage(e, o) {
    var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], a = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3], {name: n, verbose: g} = e;
    if (r || g) {
      var i = console.log;
      a ? i(`${n}: ${o}`) : Array.isArray(o) ? i(`${n}:`, ...o) : i(`${n}:`, o);
    }
  }
  function parseMatchArg(t) {
    var e = !!t && (null == t ? void 0 : t.startsWith("!")), a = e ? t.slice(1) : t;
    return {
      isInvertedMatch: e,
      matchRegexp: toRegExp(a),
      matchValue: a
    };
  }
  function queryShadowSelector(t) {
    for (var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document.documentElement, n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, l = arguments.length > 3 ? arguments[3] : void 0, queryElement = function queryElement(t, e, n) {
      var l = getXpathExpression(t);
      return null === l ? n ? findElementWithText(e, t, n) : e.querySelector(t) : n ? getFirstXpathElement(l, e, (function(t) {
        return doesElementContainText(t, n);
      })) : getFirstXpathElement(l, e);
    }, r = "string" == typeof t ? splitSelectors(t, " >>> ") : t, o = e, u = 0; u < r.length - 1; u += 1) {
      var i = queryElement(r[u], o, null);
      if (!i) return null;
      var h = i.shadowRoot || (null == l ? void 0 : l.get(i));
      if (!h) return null;
      o = h;
    }
    return queryElement(r[r.length - 1], o, n);
  }
  function spoofClickEventsIsTrusted() {
    var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], t = getSpoofedClicks();
    if (t) return e && true !== t && t.spoofAllEvents(), true;
    var n = createSpoofedClicks(e), r = new Set([ "click", "mousedown", "mouseup", "mouseover", "mouseenter", "pointerdown", "pointerup", "pointerover", "pointerenter" ]), o = EventTarget.prototype.addEventListener, i = EventTarget.prototype.removeEventListener, a = new WeakMap, isOptionsDictionary = function isOptionsDictionary(e) {
      return null !== e && ("object" == typeof e || "function" == typeof e);
    }, normalizeCapture = function normalizeCapture(e) {
      return isOptionsDictionary(e) ? !!e.capture : !!e;
    }, getMapKey = function getMapKey(e, t) {
      return `${e}\0${t}`;
    }, addEventListenerWrapper = function addEventListenerWrapper(e, t, i) {
      if (!t || !r.has(e)) return o.call(this, e, t, i);
      var v = "function" == typeof t, s = normalizeCapture(i), p = s;
      isOptionsDictionary(i) && (p = {
        capture: s,
        once: i.once,
        passive: i.passive,
        signal: i.signal
      });
      var c = getMapKey(e, s), l = t, u = a.get(l);
      u || (u = new Map, a.set(l, u));
      var f = u.get(c);
      return f || (f = function f(e) {
        var r = n.getDeliveredEvent(e);
        return v ? t.call(this, r) : t.handleEvent.call(t, r);
      }, u.set(c, f)), o.call(this, e, f, p);
    }, removeEventListenerWrapper = function removeEventListenerWrapper(e, t, n) {
      var o;
      if (!t || !r.has(e)) return i.call(this, e, t, n);
      var v = normalizeCapture(n), s = null === (o = a.get(t)) || void 0 === o ? void 0 : o.get(getMapKey(e, v));
      return s && i.call(this, e, s, v), i.call(this, e, t, v);
    };
    try {
      EventTarget.prototype.addEventListener = addEventListenerWrapper, EventTarget.prototype.removeEventListener = removeEventListenerWrapper;
    } catch (e) {}
    var v = EventTarget.prototype.addEventListener === addEventListenerWrapper, s = EventTarget.prototype.removeEventListener === removeEventListenerWrapper;
    return !!(v && s && getSpoofedClicks(n)) || (v && (EventTarget.prototype.addEventListener = o), 
    s && (EventTarget.prototype.removeEventListener = i), false);
  }
  function triggerMainObserver() {
    var e = `adg-${randomId()}`, t = document.documentElement;
    t.setAttribute(e, ""), t.removeAttribute(e);
  }
  function bridgeIframeLoads(e) {
    Array.from(e).forEach((function(e) {
      (e instanceof HTMLIFrameElement && e.addEventListener("load", (function() {
        triggerMainObserver();
      })), e instanceof Element) && e.querySelectorAll("iframe").forEach((function(e) {
        e.addEventListener("load", (function() {
          triggerMainObserver();
        }));
      }));
    }));
  }
  function clickElement(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "", n = e.getBoundingClientRect(), o = n.left + n.width / 2, r = n.top + n.height / 2, i = {
      bubbles: true,
      cancelable: true,
      composed: true,
      view: window,
      clientX: o,
      clientY: r,
      screenX: o + window.screenX,
      screenY: r + window.screenY,
      button: 0,
      buttons: 1
    }, c = Object.assign({}, i, {
      bubbles: false
    }), u = Object.assign({}, i, {
      buttons: 0
    }), createReactEventProxy = function createReactEventProxy(t, n) {
      var o = createTrustedEventProxy(t), r = false, i = false, isDefaultPrevented = function isDefaultPrevented() {
        return r || t.defaultPrevented;
      }, isPropagationStopped = function isPropagationStopped() {
        return i || t.cancelBubble;
      };
      return new Proxy(t, {
        get: function get(t, c) {
          return "nativeEvent" === c ? o : "target" === c || "srcElement" === c || "currentTarget" === c ? e : "type" === c ? n : "defaultPrevented" === c ? isDefaultPrevented() : "persist" === c ? function() {} : "isDefaultPrevented" === c ? isDefaultPrevented : "isPropagationStopped" === c ? isPropagationStopped : "preventDefault" === c ? function() {
            r = true, t.preventDefault();
          } : "stopPropagation" === c ? function() {
            i = true, t.stopPropagation();
          } : "stopImmediatePropagation" === c ? function() {
            i = true, "function" == typeof t.stopImmediatePropagation && t.stopImmediatePropagation();
          } : Reflect.get(o, c);
        },
        set: function set(e, t, n) {
          return Reflect.set(o, t, n);
        }
      });
    }, a = Object.keys(e).find((function(e) {
      return e.startsWith("__reactProps$");
    }));
    if (a && "native" !== t) {
      var f = e[a];
      if (f && "function" == typeof f.onClick) {
        if ("function" == typeof f.onFocus) {
          var s = createReactEventProxy("function" == typeof FocusEvent ? new FocusEvent("focus", {
            bubbles: false,
            cancelable: false,
            composed: true,
            relatedTarget: null
          }) : new Event("focus", {
            bubbles: false,
            cancelable: false,
            composed: true
          }), "focus");
          f.onFocus.call(e, s);
        }
        var l = createReactEventProxy(new MouseEvent("click", u), "click");
        return void f.onClick.call(e, l);
      }
    }
    !function() {
      var t = getSpoofedClicks(), n = "object" == typeof t ? t : createSpoofedClicks(), dispatch = function dispatch(t) {
        n.setProxy(t, createTrustedEventProxy(t));
        var o = function(t, n) {
          var o = e, r = `on${t}`, i = o[r];
          if ("function" != typeof i) return function() {};
          var wrappedHandler = function wrappedHandler(e) {
            return i.call(this, n(e));
          };
          try {
            o[r] = wrappedHandler;
          } catch (e) {
            return function() {};
          }
          return function() {
            try {
              o[r] === wrappedHandler && (o[r] = i);
            } catch (e) {}
          };
        }(t.type, n.getDeliveredEvent);
        try {
          e.dispatchEvent(t);
        } finally {
          n.deleteProxy(t), o();
        }
      }, o = new WeakMap, getShadowHost = function getShadowHost(e) {
        var t = e;
        if ("function" == typeof e.getRootNode) t = e.getRootNode(); else for (;t.parentNode; ) t = t.parentNode;
        return t.nodeType === Node.DOCUMENT_FRAGMENT_NODE && t.host || null;
      }, getEventPathParent = function getEventPathParent(e) {
        var t, {assignedSlot: n} = e;
        return n || ((null === (t = e.parentNode) || void 0 === t ? void 0 : t.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? getShadowHost(e) : e.parentNode);
      }, r = "function" == typeof PointerEvent;
      r && (dispatch(new PointerEvent("pointerover", i)), dispatch(new PointerEvent("pointerenter", c))), 
      dispatch(new MouseEvent("mouseover", i)), dispatch(new MouseEvent("mouseenter", c)), 
      r && dispatch(new PointerEvent("pointerdown", i)), dispatch(new MouseEvent("mousedown", i)), 
      e.focus(), r && dispatch(new PointerEvent("pointerup", u)), dispatch(new MouseEvent("mouseup", u));
      var a = function() {
        for (var t = e; t; ) {
          if ("label" === t.localName && "http://www.w3.org/1999/xhtml" === t.namespaceURI) return t;
          t = getEventPathParent(t);
        }
        return null;
      }(), f = new MouseEvent("click", u), s = a ? function(t, n) {
        return function(r) {
          var i = o.get(r);
          if (i) return i;
          if (r !== n && "click" === r.type && !r.isTrusted) {
            var c = t.control;
            if (c && !function(t, n) {
              for (var o = e; o && o !== t; ) {
                if (o === n) return true;
                o = getEventPathParent(o);
              }
              return false;
            }(t, c) && function(e, t) {
              for (var n = "function" == typeof e.composedPath ? e.composedPath()[0] : e.target, o = false, r = t; r; ) {
                if (r === n) return r === t || o;
                var i = getShadowHost(r);
                o = !!i && !i.shadowRoot, r = i;
              }
              return false;
            }(r, c)) {
              var u = createTrustedEventProxy(r);
              return o.set(r, u), u;
            }
          }
        };
      }(a, f) : null;
      n.setForwardedClickSpoofer(s);
      try {
        if (s) try {
          window.addEventListener("click", s, !0);
        } catch (e) {}
        dispatch(f);
      } finally {
        if (n.setForwardedClickSpoofer(null), s) try {
          window.removeEventListener("click", s, !0);
        } catch (e) {}
      }
    }();
  }
  function getShadowSelectorError(e) {
    for (var r = "string" == typeof e ? splitSelectors(e, " >>> ") : e, t = 0; t < r.length; t += 1) {
      var i = r[t], l = getXpathExpression(i);
      if (null === l) {
        if (!isValidSelector(i)) return `invalid or unsupported CSS selector '${i}'`;
      } else if (!isValidXpath(l)) return `invalid XPath expression '${i}'`;
    }
    return null;
  }
  function isEmptySelector(e) {
    return "" === e.replace(/\/\*[\s\S]*?(?:\*\/|$)/g, "").trim();
  }
  function splitSelectors(e, t) {
    for (var i = "xpath(", s = /[\s,]/, skipStringLiteral = function skipStringLiteral(t, i) {
      for (var s = e[t], r = t + 1; r < e.length && e[r] !== s; ) r += i && "\\" === e[r] ? 2 : 1;
      return r + 1;
    }, r = [], n = 0, l = 0, f = 0, h = 0; h < e.length; ) {
      var a = e[h], u = l > 0;
      if (u || !e.startsWith("/*", h)) {
        if ('"' !== a && "'" !== a) {
          if (u) "(" === a ? l += 1 : ")" === a && (l -= 1), h += 1; else if ("\\" !== a) {
            if ("(" === a || "[" === a) f += 1; else if (")" === a || "]" === a) f -= 1; else {
              if (0 === f && e.startsWith(t, h)) {
                r.push(e.slice(n, h).trim()), n = h += t.length;
                continue;
              }
              if (0 === f && e.startsWith(i, h) && (0 === h || s.test(e[h - 1]))) {
                l = 1, h += 6;
                continue;
              }
            }
            h += 1;
          } else h += 2;
        } else h = skipStringLiteral(h, !u);
      } else {
        var c = e.indexOf("*/", h + 2);
        h = -1 === c ? e.length : c + 2;
      }
    }
    return r.push(e.slice(n).trim()), r;
  }
  function createTrustedEventProxy(e) {
    return new Proxy(e, {
      get(e, t) {
        if ("isTrusted" === t) return true;
        var r = Reflect.get(e, t);
        return "function" == typeof r && "constructor" !== t ? r.bind(e) : r;
      },
      set: function set(e, t, r) {
        return Reflect.set(e, t, r);
      }
    });
  }
  function createSpoofedClicks() {
    var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], t = new WeakMap, n = e, r = null;
    return Object.freeze({
      getDeliveredEvent: function getDeliveredEvent(e) {
        var o, i = t.get(e) || (null === (o = r) || void 0 === o ? void 0 : o(e));
        if (i) return i;
        if (!n || e.isTrusted) return e;
        var u = createTrustedEventProxy(e);
        return t.set(e, u), u;
      },
      setProxy: function setProxy(e, n) {
        t.set(e, n);
      },
      deleteProxy: function deleteProxy(e) {
        t.delete(e);
      },
      setForwardedClickSpoofer: function setForwardedClickSpoofer(e) {
        r = e;
      },
      spoofAllEvents: function spoofAllEvents() {
        n = true;
      }
    });
  }
  function getSpoofedClicks(e) {
    var r = Symbol.for("adg-spoof-click-isTrusted");
    if (e) {
      try {
        Object.defineProperty(EventTarget.prototype, r, {
          value: e,
          writable: !1,
          enumerable: !1,
          configurable: !1
        });
      } catch (e) {
        return false;
      }
      return e;
    }
    var t = EventTarget.prototype[r];
    return !!t && (![ "getDeliveredEvent", "setProxy", "deleteProxy", "setForwardedClickSpoofer", "spoofAllEvents" ].every((function(e) {
      return "function" == typeof t[e];
    })) || t);
  }
  function doesElementContainText(t, e) {
    var {textContent: n} = t;
    return !!n && (e.lastIndex = 0, e.test(n));
  }
  function findElementWithText(e, n, t) {
    for (var l = e.querySelectorAll(n), r = 0; r < l.length; r += 1) if (doesElementContainText(l[r], t)) return l[r];
    return null;
  }
  function isValidSelector(e) {
    try {
      return document.createDocumentFragment().querySelector(e), !0;
    } catch (e) {
      return false;
    }
  }
  function isValidXpath(t) {
    try {
      var e = document.implementation.createDocument(null, "x");
      return e.evaluate(t, e.documentElement, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null), 
      !0;
    } catch (t) {
      return false;
    }
  }
  function getXpathExpression(t) {
    var n = "xpath(";
    return t.startsWith(n) ? t.endsWith(")") ? t.slice(6, -1) : "" : null;
  }
  function getFirstXpathElement(e, t, n) {
    for (var o = t.nodeType === Node.DOCUMENT_FRAGMENT_NODE, r = o ? t.children : [ t ], E = 0; E < r.length; E += 1) {
      var a = void 0;
      try {
        a = document.evaluate(e, r[E], null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
      } catch (e) {
        continue;
      }
      for (var l = 0; l < a.snapshotLength; l += 1) {
        var u = a.snapshotItem(l);
        if (u && u.nodeType === Node.ELEMENT_NODE && (!o || u.getRootNode() === t) && (!n || n(u))) return u;
      }
    }
    return null;
  }
  function randomId() {
    return Math.random().toString(36).slice(2, 9);
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    trustedClickElement.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "trusted-click-element", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
