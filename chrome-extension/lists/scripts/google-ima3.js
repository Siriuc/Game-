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
const numbers = pickRules({"hosts":{"247sports.com":[0],"35volitantplimsoles5.com":[0],"adrianmissionminute.com":[0],"alejandrocenturyoil.com":[0],"aleklasa.pl":[0],"alleneconomicmatter.com":[0],"alphatv.gr":[0],"ani5.top":[0],"ani7.top":[0],"antecoxalbobbing1010.com":[0],"aryplus.tv":[0],"benjaminreducecommunity.com":[0],"berlingske.dk":[0],"bethshouldercan.com":[0],"biznesinfo.pl":[0],"brittanyaheadnew.com":[0],"brittanytotalunder.com":[0],"brittneystandardwestern.com":[0],"bt.dk":[0],"charlessheimprove.com":[0],"charlestoughrace.com":[0],"christopheruntilpoint.com":[0],"cineverse.com":[0],"claireguessthousand.com":[0],"clarksonathletics.com":[0],"cookinggames.com":[0],"crystaltreatmenteast.com":[0],"cyamidpulverulence530.com":[0],"dashboard.videograph.ai":[0],"dianaavoidthey.com":[0],"diananatureforeign.com":[0],"domekiogrodek.pl":[0],"donaldlineelse.com":[0],"dovechannel.com":[0],"edwardarriveoften.com":[0],"elevensports.pl":[0],"evelynthankregion.com":[0],"foxsports.com.au":[0],"geekweek.pl":[0],"geotastic.net":[0],"girlgames.com":[0],"goniec.pl":[0],"goracetematy.pl":[0],"guidon40hyporadius9.com":[0],"h5.4j.com":[0],"heatherdiscussionwhen.com":[0],"heatherwholeinvolve.com":[0],"housecardsummerbutton.com":[0],"ianrequireadult.com":[0],"ichannela.com":[0],"ign.com":[0],"ipla.tv":[0],"jamessoundcost.com":[0],"jamiesamewalk.com":[0],"jayservicestuff.com":[0],"jefferycontrolmodel.com":[0],"jennifercertaindevelopment.com":[0],"jessicaclearout.com":[0],"jessicaglassauthor.com":[0],"jilliandescribecompany.com":[0],"johnalwayssame.com":[0],"johntryopen.com":[0],"jonathansociallike.com":[0],"josephseveralconcern.com":[0],"jut-su.online":[0],"kathleenmemberhistory.com":[0],"kellywhatcould.com":[0],"kennethofficialitem.com":[0],"kimberlyonlocal.com":[0],"kristiesoundsimply.com":[0],"lancewhosedifficult.com":[0],"lauradaydo.com":[0],"lelum.pl":[0],"lisatrialidea.com":[0],"lorimuchbenefit.com":[0],"lukecomparetwo.com":[0],"lukesitturn.com":[0],"mamadu.pl":[0],"mariatheserepublican.com":[0],"marissasharecareer.com":[0],"maryspecialwatch.com":[0],"maxfinishseveral.com":[0],"media.cms.markiza.sk":[0],"midnightpulp.com":[0],"mikaylaarealike.com":[0],"misterdonghua.in":[0],"morganoperationface.com":[0],"nathanfromsubject.com":[0],"nicholasbreakplan.com":[0],"pacjenci.pl":[0],"paulkitchendark.com":[0],"phenomenalityuniform.com":[0],"polsatboxgo.pl":[0],"polsatnews.pl":[0],"polsatsport.pl":[0],"portalparentingowy.pl":[0],"poszkole.pl":[0],"rebeccasciencestreet.com":[0],"redcdn.pl":[0],"redefine.pl":[0],"redheadsound.studio":[0],"richardquestionbuilding.com":[0],"richardsignfish.com":[0],"richardstorehalf.com":[0],"robertordercharacter.com":[0],"robertplacespace.com":[0],"rolnikinfo.pl":[0],"rpmplay.online":[0],"rynek-kolejowy.pl":[0],"sandratableother.com":[0],"sarahnewspaperbeat.com":[0],"screambox.com":[0],"screenrant.com":[0],"si.com":[0],"sigmatv.com":[0],"smakosze.pl":[0],"sonyliv.com":[0],"southpark.*":[0],"southparkstudios.*":[0],"sporteurope.tv":[0],"sportitalialive.com":[0],"susanhavekeep.com":[0],"swiatzwierzat.pl":[0],"swipeto.pl":[0],"theroot.com":[0],"thomasalthoughhear.com":[0],"timesofindia.indiatimes.com":[0],"timmaybealready.com":[0],"titans.com.au":[0],"toddpartneranimal.com":[0],"turysci.pl":[0],"tvp.info":[0],"tvp.pl":[0],"tvpparlament.pl":[0],"twojapogoda.pl":[0],"un-block-voe.net":[0],"urochsunloath.com":[0],"voe-unblock.*":[0],"voe.sx":[0],"voeunbl0ck.com":[0],"voeunblk.com":[0],"voeunblock.com":[0],"voeunblock2.com":[0],"walterprettytheir.com":[0],"watch.plex.tv":[0],"zacharycollectionmight.com":[0]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [[]];
const run = function GoogleIma3(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function GoogleIma3(source) {
    var _window$google$ima;
    var VERSION = "3.746.0";
    var ima = {};
    var AdDisplayContainer = function AdDisplayContainer(containerElement) {
      var divElement = document.createElement("div");
      divElement.style.setProperty("display", "none", "important");
      divElement.style.setProperty("visibility", "collapse", "important");
      if (containerElement) {
        containerElement.appendChild(divElement);
      }
    };
    AdDisplayContainer.prototype.destroy = noopFunc;
    AdDisplayContainer.prototype.initialize = noopFunc;
    var ImaSdkSettings = function ImaSdkSettings() {};
    ImaSdkSettings.CompanionBackfillMode = {
      ALWAYS: "always",
      ON_MASTER_AD: "on_master_ad"
    };
    ImaSdkSettings.VpaidMode = {
      DISABLED: 0,
      ENABLED: 1,
      INSECURE: 2
    };
    ImaSdkSettings.prototype = {
      c: true,
      f: {},
      i: false,
      l: "",
      p: "",
      r: 0,
      t: "",
      v: "",
      getCompanionBackfill: noopFunc,
      getDisableCustomPlaybackForIOS10Plus() {
        return this.i;
      },
      getDisabledFlashAds: function getDisabledFlashAds() {
        return true;
      },
      getFeatureFlags() {
        return this.f;
      },
      getLocale() {
        return this.l;
      },
      getNumRedirects() {
        return this.r;
      },
      getPlayerType() {
        return this.t;
      },
      getPlayerVersion() {
        return this.v;
      },
      getPpid() {
        return this.p;
      },
      getVpaidMode() {
        return this.C;
      },
      isCookiesEnabled() {
        return this.c;
      },
      isVpaidAdapter() {
        return this.M;
      },
      setCompanionBackfill: noopFunc,
      setAutoPlayAdBreaks(a) {
        this.K = a;
      },
      setCookiesEnabled(c) {
        this.c = !!c;
      },
      setDisableCustomPlaybackForIOS10Plus(i) {
        this.i = !!i;
      },
      setDisableFlashAds: noopFunc,
      setFeatureFlags(f) {
        this.f = !!f;
      },
      setIsVpaidAdapter(a) {
        this.M = a;
      },
      setLocale(l) {
        this.l = !!l;
      },
      setNumRedirects(r) {
        this.r = !!r;
      },
      setPageCorrelator(a) {
        this.R = a;
      },
      setPlayerType(t) {
        this.t = !!t;
      },
      setPlayerVersion(v) {
        this.v = !!v;
      },
      setPpid(p) {
        this.p = !!p;
      },
      setVpaidMode(a) {
        this.C = a;
      },
      setSessionId: noopFunc,
      setStreamCorrelator: noopFunc,
      setVpaidAllowed: noopFunc,
      CompanionBackfillMode: {
        ALWAYS: "always",
        ON_MASTER_AD: "on_master_ad"
      },
      VpaidMode: {
        DISABLED: 0,
        ENABLED: 1,
        INSECURE: 2
      }
    };
    var EventHandler = function EventHandler() {
      this.listeners = new Map;
      this._dispatch = function(e) {
        var listeners = this.listeners.get(e.type);
        listeners = listeners ? listeners.values() : [];
        for (var _i = 0, _Array$from = Array.from(listeners); _i < _Array$from.length; _i++) {
          var listener = _Array$from[_i];
          try {
            listener(e);
          } catch (r) {
            logMessage(source, r);
          }
        }
      };
      this.addEventListener = function(types, callback, options, context) {
        if (!Array.isArray(types)) {
          types = [ types ];
        }
        for (var i = 0; i < types.length; i += 1) {
          var type = types[i];
          if (!this.listeners.has(type)) {
            this.listeners.set(type, new Map);
          }
          this.listeners.get(type).set(callback, callback.bind(context || this));
        }
      };
      this.removeEventListener = function(types, callback) {
        if (!Array.isArray(types)) {
          types = [ types ];
        }
        for (var i = 0; i < types.length; i += 1) {
          var _this$listeners$get;
          var type = types[i];
          (_this$listeners$get = this.listeners.get(type)) === null || _this$listeners$get === void 0 || _this$listeners$get.delete(callback);
        }
      };
    };
    var AdsManager = new EventHandler;
    AdsManager.volume = 1;
    AdsManager.collapse = noopFunc;
    AdsManager.configureAdsManager = noopFunc;
    AdsManager.destroy = noopFunc;
    AdsManager.discardAdBreak = noopFunc;
    AdsManager.expand = noopFunc;
    AdsManager.focus = noopFunc;
    AdsManager.getAdSkippableState = function() {
      return false;
    };
    AdsManager.getCuePoints = function() {
      return [ 0 ];
    };
    AdsManager.getCurrentAd = function() {
      return currentAd;
    };
    AdsManager.getCurrentAdCuePoints = function() {
      return [];
    };
    AdsManager.getRemainingTime = function() {
      return 0;
    };
    AdsManager.getVolume = function() {
      return this.volume;
    };
    AdsManager.init = noopFunc;
    AdsManager.isCustomClickTrackingUsed = function() {
      return false;
    };
    AdsManager.isCustomPlaybackUsed = function() {
      return false;
    };
    AdsManager.pause = noopFunc;
    AdsManager.requestNextAdBreak = noopFunc;
    AdsManager.resize = noopFunc;
    AdsManager.resume = noopFunc;
    AdsManager.setVolume = function(v) {
      this.volume = v;
    };
    AdsManager.skip = noopFunc;
    AdsManager.start = function() {
      for (var _i2 = 0, _arr = [ AdEvent.Type.ALL_ADS_COMPLETED, AdEvent.Type.CONTENT_RESUME_REQUESTED ]; _i2 < _arr.length; _i2++) {
        var type = _arr[_i2];
        try {
          this._dispatch(new ima.AdEvent(type));
        } catch (e) {
          logMessage(source, e);
        }
      }
    };
    AdsManager.stop = noopFunc;
    AdsManager.updateAdsRenderingSettings = noopFunc;
    var manager = Object.create(AdsManager);
    var AdsManagerLoadedEvent = function AdsManagerLoadedEvent(type, adsRequest, userRequestContext) {
      this.type = type;
      this.adsRequest = adsRequest;
      this.userRequestContext = userRequestContext;
    };
    AdsManagerLoadedEvent.prototype = {
      getAdsManager: function getAdsManager() {
        return manager;
      },
      getUserRequestContext() {
        if (this.userRequestContext) {
          return this.userRequestContext;
        }
        return {};
      }
    };
    AdsManagerLoadedEvent.Type = {
      ADS_MANAGER_LOADED: "adsManagerLoaded"
    };
    var AdsLoader = EventHandler;
    AdsLoader.prototype.settings = new ImaSdkSettings;
    AdsLoader.prototype.contentComplete = noopFunc;
    AdsLoader.prototype.destroy = noopFunc;
    AdsLoader.prototype.getSettings = function() {
      return this.settings;
    };
    AdsLoader.prototype.getVersion = function() {
      return VERSION;
    };
    AdsLoader.prototype.requestAds = function(adsRequest, userRequestContext) {
      var _this = this;
      requestAnimationFrame((function() {
        var {ADS_MANAGER_LOADED: ADS_MANAGER_LOADED} = AdsManagerLoadedEvent.Type;
        var event = new ima.AdsManagerLoadedEvent(ADS_MANAGER_LOADED, adsRequest, userRequestContext);
        _this._dispatch(event);
      }));
      var e = new ima.AdError("adPlayError", 1205, 1205, "The browser prevented playback initiated without user interaction.", adsRequest, userRequestContext);
      requestAnimationFrame((function() {
        _this._dispatch(new ima.AdErrorEvent(e));
      }));
    };
    var AdsRenderingSettings = noopFunc;
    var AdsRequest = function AdsRequest() {};
    AdsRequest.prototype = {
      setAdWillAutoPlay: noopFunc,
      setAdWillPlayMuted: noopFunc,
      setContinuousPlayback: noopFunc
    };
    var AdPodInfo = function AdPodInfo() {};
    AdPodInfo.prototype = {
      getAdPosition: function getAdPosition() {
        return 1;
      },
      getIsBumper: function getIsBumper() {
        return false;
      },
      getMaxDuration: function getMaxDuration() {
        return -1;
      },
      getPodIndex: function getPodIndex() {
        return 1;
      },
      getTimeOffset: function getTimeOffset() {
        return 0;
      },
      getTotalAds: function getTotalAds() {
        return 1;
      }
    };
    var UniversalAdIdInfo = function UniversalAdIdInfo() {};
    UniversalAdIdInfo.prototype.getAdIdRegistry = function() {
      return "";
    };
    UniversalAdIdInfo.prototype.getAdIsValue = function() {
      return "";
    };
    var Ad = function Ad() {};
    Ad.prototype = {
      pi: new AdPodInfo,
      getAdId: function getAdId() {
        return "";
      },
      getAdPodInfo() {
        return this.pi;
      },
      getAdSystem: function getAdSystem() {
        return "";
      },
      getAdvertiserName: function getAdvertiserName() {
        return "";
      },
      getApiFramework: function getApiFramework() {
        return null;
      },
      getCompanionAds: function getCompanionAds() {
        return [];
      },
      getContentType: function getContentType() {
        return "";
      },
      getCreativeId: function getCreativeId() {
        return "";
      },
      getCreativeAdId: function getCreativeAdId() {
        return "";
      },
      getDealId: function getDealId() {
        return "";
      },
      getDescription: function getDescription() {
        return "";
      },
      getDuration: function getDuration() {
        return 8.5;
      },
      getHeight: function getHeight() {
        return 0;
      },
      getMediaUrl: function getMediaUrl() {
        return null;
      },
      getMinSuggestedDuration: function getMinSuggestedDuration() {
        return -2;
      },
      getSkipTimeOffset: function getSkipTimeOffset() {
        return -1;
      },
      getSurveyUrl: function getSurveyUrl() {
        return null;
      },
      getTitle: function getTitle() {
        return "";
      },
      getTraffickingParametersString: function getTraffickingParametersString() {
        return "";
      },
      getUiElements: function getUiElements() {
        return [ "" ];
      },
      getUniversalAdIdRegistry: function getUniversalAdIdRegistry() {
        return "unknown";
      },
      getUniversalAdIds: function getUniversalAdIds() {
        return [ new UniversalAdIdInfo ];
      },
      getUniversalAdIdValue: function getUniversalAdIdValue() {
        return "unknown";
      },
      getVastMediaBitrate: function getVastMediaBitrate() {
        return 0;
      },
      getVastMediaHeight: function getVastMediaHeight() {
        return 0;
      },
      getVastMediaWidth: function getVastMediaWidth() {
        return 0;
      },
      getWidth: function getWidth() {
        return 0;
      },
      getWrapperAdIds: function getWrapperAdIds() {
        return [ "" ];
      },
      getWrapperAdSystems: function getWrapperAdSystems() {
        return [ "" ];
      },
      getWrapperCreativeIds: function getWrapperCreativeIds() {
        return [ "" ];
      },
      isLinear: function isLinear() {
        return true;
      },
      isSkippable() {
        return true;
      }
    };
    var CompanionAd = function CompanionAd() {};
    CompanionAd.prototype = {
      getAdSlotId: function getAdSlotId() {
        return "";
      },
      getContent: function getContent() {
        return "";
      },
      getContentType: function getContentType() {
        return "";
      },
      getHeight: function getHeight() {
        return 1;
      },
      getWidth: function getWidth() {
        return 1;
      }
    };
    var AdError = function AdError(type, code, vast, message, adsRequest, userRequestContext) {
      this.errorCode = code;
      this.message = message;
      this.type = type;
      this.adsRequest = adsRequest;
      this.userRequestContext = userRequestContext;
      this.getErrorCode = function() {
        return this.errorCode;
      };
      this.getInnerError = function() {
        return null;
      };
      this.getMessage = function() {
        return this.message;
      };
      this.getType = function() {
        return this.type;
      };
      this.getVastErrorCode = function() {
        return this.vastErrorCode;
      };
      this.toString = function() {
        return `AdError ${this.errorCode}: ${this.message}`;
      };
    };
    AdError.ErrorCode = {};
    AdError.Type = {};
    var isEngadget = function isEngadget() {
      try {
        for (var _i3 = 0, _Object$values = Object.values(window.vidible._getContexts()); _i3 < _Object$values.length; _i3++) {
          var _ctx$getPlayer;
          var ctx = _Object$values[_i3];
          if ((_ctx$getPlayer = ctx.getPlayer()) !== null && _ctx$getPlayer !== void 0 && (_ctx$getPlayer = _ctx$getPlayer.div) !== null && _ctx$getPlayer !== void 0 && _ctx$getPlayer.innerHTML.includes("www.engadget.com")) {
            return true;
          }
        }
      } catch (e) {}
      return false;
    };
    var currentAd = isEngadget() ? undefined : new Ad;
    var AdEvent = function AdEvent(type) {
      this.type = type;
    };
    AdEvent.prototype = {
      getAd: function getAd() {
        return currentAd;
      },
      getAdData: function getAdData() {}
    };
    AdEvent.Type = {
      AD_BREAK_READY: "adBreakReady",
      AD_BUFFERING: "adBuffering",
      AD_CAN_PLAY: "adCanPlay",
      AD_METADATA: "adMetadata",
      AD_PROGRESS: "adProgress",
      ALL_ADS_COMPLETED: "allAdsCompleted",
      CLICK: "click",
      COMPLETE: "complete",
      CONTENT_PAUSE_REQUESTED: "contentPauseRequested",
      CONTENT_RESUME_REQUESTED: "contentResumeRequested",
      DURATION_CHANGE: "durationChange",
      EXPANDED_CHANGED: "expandedChanged",
      FIRST_QUARTILE: "firstQuartile",
      IMPRESSION: "impression",
      INTERACTION: "interaction",
      LINEAR_CHANGE: "linearChange",
      LINEAR_CHANGED: "linearChanged",
      LOADED: "loaded",
      LOG: "log",
      MIDPOINT: "midpoint",
      PAUSED: "pause",
      RESUMED: "resume",
      SKIPPABLE_STATE_CHANGED: "skippableStateChanged",
      SKIPPED: "skip",
      STARTED: "start",
      THIRD_QUARTILE: "thirdQuartile",
      USER_CLOSE: "userClose",
      VIDEO_CLICKED: "videoClicked",
      VIDEO_ICON_CLICKED: "videoIconClicked",
      VIEWABLE_IMPRESSION: "viewable_impression",
      VOLUME_CHANGED: "volumeChange",
      VOLUME_MUTED: "mute"
    };
    var AdErrorEvent = function AdErrorEvent(error) {
      this.error = error;
      this.type = "adError";
      this.getError = function() {
        return this.error;
      };
      this.getUserRequestContext = function() {
        var _this$error;
        if ((_this$error = this.error) !== null && _this$error !== void 0 && _this$error.userRequestContext) {
          return this.error.userRequestContext;
        }
        return {};
      };
    };
    AdErrorEvent.Type = {
      AD_ERROR: "adError"
    };
    var CustomContentLoadedEvent = function CustomContentLoadedEvent() {};
    CustomContentLoadedEvent.Type = {
      CUSTOM_CONTENT_LOADED: "deprecated-event"
    };
    var CompanionAdSelectionSettings = function CompanionAdSelectionSettings() {};
    CompanionAdSelectionSettings.CreativeType = {
      ALL: "All",
      FLASH: "Flash",
      IMAGE: "Image"
    };
    CompanionAdSelectionSettings.ResourceType = {
      ALL: "All",
      HTML: "Html",
      IFRAME: "IFrame",
      STATIC: "Static"
    };
    CompanionAdSelectionSettings.SizeCriteria = {
      IGNORE: "IgnoreSize",
      SELECT_EXACT_MATCH: "SelectExactMatch",
      SELECT_NEAR_MATCH: "SelectNearMatch"
    };
    var AdCuePoints = function AdCuePoints() {};
    AdCuePoints.prototype = {
      getCuePoints: function getCuePoints() {
        return [];
      },
      getAdIdRegistry: function getAdIdRegistry() {
        return "";
      },
      getAdIdValue: function getAdIdValue() {
        return "";
      }
    };
    var AdProgressData = noopFunc;
    Object.assign(ima, {
      AdCuePoints: AdCuePoints,
      AdDisplayContainer: AdDisplayContainer,
      AdError: AdError,
      AdErrorEvent: AdErrorEvent,
      AdEvent: AdEvent,
      AdPodInfo: AdPodInfo,
      AdProgressData: AdProgressData,
      AdsLoader: AdsLoader,
      AdsManager: manager,
      AdsManagerLoadedEvent: AdsManagerLoadedEvent,
      AdsRenderingSettings: AdsRenderingSettings,
      AdsRequest: AdsRequest,
      CompanionAd: CompanionAd,
      CompanionAdSelectionSettings: CompanionAdSelectionSettings,
      CustomContentLoadedEvent: CustomContentLoadedEvent,
      gptProxyInstance: {},
      ImaSdkSettings: ImaSdkSettings,
      OmidAccessMode: {
        DOMAIN: "domain",
        FULL: "full",
        LIMITED: "limited"
      },
      OmidVerificationVendor: {
        1: "OTHER",
        2: "MOAT",
        3: "DOUBLEVERIFY",
        4: "INTEGRAL_AD_SCIENCE",
        5: "PIXELATE",
        6: "NIELSEN",
        7: "COMSCORE",
        8: "MEETRICS",
        9: "GOOGLE",
        OTHER: 1,
        MOAT: 2,
        DOUBLEVERIFY: 3,
        INTEGRAL_AD_SCIENCE: 4,
        PIXELATE: 5,
        NIELSEN: 6,
        COMSCORE: 7,
        MEETRICS: 8,
        GOOGLE: 9
      },
      settings: new ImaSdkSettings,
      UiElements: {
        AD_ATTRIBUTION: "adAttribution",
        COUNTDOWN: "countdown"
      },
      UniversalAdIdInfo: UniversalAdIdInfo,
      VERSION: VERSION,
      ViewMode: {
        FULLSCREEN: "fullscreen",
        NORMAL: "normal"
      }
    });
    if (!window.google) {
      window.google = {};
    }
    if ((_window$google$ima = window.google.ima) !== null && _window$google$ima !== void 0 && _window$google$ima.dai) {
      ima.dai = window.google.ima.dai;
    }
    window.google.ima = ima;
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
  function noopFunc() {}
  function logMessage(e, o) {
    var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], a = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3], {name: n, verbose: g} = e;
    if (r || g) {
      var i = console.log;
      a ? i(`${n}: ${o}`) : Array.isArray(o) ? i(`${n}:`, ...o) : i(`${n}:`, o);
    }
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    GoogleIma3.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "google-ima3", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
