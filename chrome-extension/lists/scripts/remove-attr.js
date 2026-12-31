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
const numbers = pickRules({"hosts":{"360.ru":[0],"9gag.com":[1],"adz7short.space":[2],"aeroflot.ru":[3],"allcalidad.club":[4],"androidinsider.ru":[5],"artnews.com":[1],"ashemaletube.com":[6],"automobile-catalog.com":[1],"av01.*":[7],"ay.live":[8],"aylink.co":[9],"base64decode.org":[1],"beegnow.com":[10],"bitcotasks.com":[11],"bombuj.si":[12,13],"btvsports.lol":[14],"buienalarm.be":[1],"buienalarm.nl":[1],"cher-poisk.ru":[15],"clk.ink":[16],"cloudbate.com":[17],"club-opel.com":[18],"countrylife.co.uk":[1],"cpmlink.pro":[19],"cyclingnews.com":[1],"daily.co.jp":[1],"deadline.com":[1],"dictionary.cambridge.org":[1],"dlupload.com":[20],"dragontea.ink":[21],"dvdgayonline.com":[4],"dvdgayporn.com":[4],"echo24.de":[1],"enit.in":[22],"eponuda.com":[1],"euronews.com":[1],"express.co.uk":[1],"f4scdn.com":[23,24],"f4splay.vip":[24,25],"f4stream.com":[23],"fandom.com":[1],"faucet.shorterall.com":[26],"femmeactuelle.fr":[1],"filmweb.pl":[27],"firstpost.com":[28],"fithelptipz.com":[29],"flightconnections.com":[30],"fourfourtwo.com":[1],"freemp3.tube":[31],"freex2line.online":[32],"freexcafe.com":[33],"gamatotv.info":[4],"gamesradar.com":[1],"gamingbible.com":[1],"gardeningknowhow.com":[1],"gearjunkie.com":[1],"geo.fr":[1],"getnews.jp":[1],"gitizle.vip":[8],"gitlink.pro":[9],"gloria.hr":[1],"goku-tv.pics":[34],"goldderby.com":[1],"golfmonthly.com":[1],"goodto.com":[1],"gplinks.co":[35],"guitarplayer.com":[1],"hb-nippon.com":[1],"hdlivegames.xyz":[36],"hdmovie20.com":[4],"hltv.org":[37],"homebuilding.co.uk":[1],"horseandhound.co.uk":[1],"hq-porner.com":[38],"htmlsave.com":[39],"igay69.com":[40],"iir.ai":[41],"ilsoftware.it":[42],"imgbox.com":[43,44],"imgur.com":[45],"index.hr":[1],"interia.pl":[46],"iseekgirls.com":[47],"it-like.ru":[48],"itsfuck.com":[49],"javct.net":[24],"javfilms.com":[50],"javtrailers.com":[51],"jetanimes.com":[4],"keizai.biz":[1],"kokoshka.*":[4],"livescience.com":[1],"lockr.so":[52],"londonpogomap.com":[53],"lustfocus.net":[54],"mamastar.jp":[1],"manchestereveningnews.co.uk":[1],"mcloud.*":[55],"mega4up.com":[56],"mega4upload.com":[57],"meteoradar.co.uk":[1],"meteox.com":[1],"missav.*":[58],"missav123.com":[58],"missav78.top":[59],"missav888.com":[58],"movs4u.*":[4],"musicradar.com":[1],"myinstants.com":[1],"myuploadedpremium.de":[60],"n.fcd.su":[61],"netmovies.to":[62,63],"netvasco.com.br":[1],"nexttv.com":[1],"niederschlagsradar.de":[1],"nikkansports.com":[1],"nlab.itmedia.co.jp":[1],"notube.net":[64],"nycpokemap.com":[53],"oceantech.xyz":[65],"okuyami-information.com":[1],"onionplay.*":[54],"onionplay.media":[54],"optifine.net":[66],"oxfordlearnersdictionaries.com":[1],"p4link.com":[65],"pcgamer.com":[1],"pcgamesn.com":[67],"pelishouse.*":[54],"petsradar.com":[1],"photos.freeones.com":[68],"playground.ru":[69],"primesrc.me":[70],"primewire.*":[71],"primewire.pw":[71],"promo-visits.site":[72],"przegladsportowy.onet.pl":[1],"rackusreads.com":[73],"ranoz.gg":[74],"rarbgproxy.to":[75],"readli.net":[76],"realhomes.com":[1],"renault-club.cz":[18],"reverso.net":[1],"robbreport.com":[1],"rollingstone.com":[1],"sadeempc.com":[77],"safefileku.com":[78],"sat24.com":[1],"seeflix.to":[79],"serialyzadara.cz":[80],"sex-torrent.net":[81],"sgpokemap.com":[53],"shorterall.com":[72],"shortix.co":[82],"shortlist.com":[1],"shtms.co":[8],"slideshare.net":[83,84],"sms24.me":[1],"snaptik.app":[85],"soranews24.com":[86,87,88,89],"sozosblog.com":[90],"startseite.to":[91],"stilltube.com":[49],"streamsport.*":[92],"streamz.cc":[93],"swiftuploads.com":[94],"sydneypogomap.com":[53],"techlearning.com":[1],"techradar.com":[1],"telecharger-youtube-mp3.com":[95],"theluckygene.com":[96],"thenation.com":[1],"thepiratebay.org":[97],"thestreet.com":[98],"thumpertalk.com":[99],"tokuzilla.net":[100],"tomsguide.com":[1],"tomshardware.com":[1],"toptenreviews.com":[1],"toyota-club.eu":[18],"tr.link":[101],"tusfiles.net":[102],"uiil.ink":[31],"up-4ever.org":[103,104],"upload-4ever.com":[105],"uppercutmma.com":[1],"urldecoder.org":[1],"userscloud.com":[106,107],"uzunversiyon.xyz":[9],"vanpokemap.com":[53],"vebma.com":[108],"veryfastdownload.pw":[109],"vibe.com":[1],"vid2faf.*":[55],"vidplay.*":[55],"vidstream.*":[55],"vidstreamz.online":[55],"vizcloud.*":[55],"vizcloud2.*":[55],"vpzserver.com":[29],"vumoo.cc":[4],"waploaded.com":[110],"weatherzone.com":[1],"weerplaza.nl":[1],"weerslag.nl":[1],"willyweather.com.au":[1],"windowscentral.com":[1],"wootly.ch":[111],"worldjournal.com":[1],"wykop.pl":[1],"xxxhentai.net":[112],"yindex.xyz":[9],"zekamashi.net":[1],"zoneofgames.ru":[113],"zxcprime.icu":[114]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["style","article div[style*=\"250px\"][style^=\"--\"]"],["onerror","script[id][onerror]"],["href","#continue"],["href",".slick-slide > div a[href^=\"https://russpass.ru/\"]"],["href","a[href]#clickfakeplayer"],["href","p > a[href^=\"https://fas.st/\"]:not(.post-action-accent)"],["style","#b-site-wrapper"],["onclick","a[href^=\"/video/\"][onclick^=\"setTimeout\"]"],["data-ppcnt_ads","main"],["data-ppcnt_ads|onclick","#main[onclick*=\"mainClick\"]"],["data-id",".thumbs > li > a[href][data-id]"],["onerror","script[src^=\"https://www.googletagmanager.com/gtag/js?\"]"],["href","#players a[target=\"_blank\"]"],["href","a[id][target=\"_blank\"][onclick*=\"Reklam\"]"],["href",".page-header a[href^=\"mailto:\"]"],["style","body"],["href","a[href='/skiplink'][target='_blank']"],["onclick",".play-now"],["class","body > div#obalovydiv"],["data-ppcnt_ads|onclick","#main[onclick*=\"mainClick\"]","stay"],["href",".card-body .col-lg-6 > div > div > a[target=\"_blank\"]:has(> .btn-incomplete), #chooseTopic center > a.mylink[target=\"_blank\"]"],["style","body > div[style]:not([id])"],["onclick","button#continue[onclick^=\"window.open\"]"],["data-block-adblock",".player-wrap","asap stay"],["data-block-adblock",".player-wrap[data-block-adblock]"],["data-ads",".player-wrap"],["onclick",".claim-button"],["style","header#mainPageHeader[style^=\"height:\"]"],["href","p[class^=\"story_para_\"] > a[target=\"_blank\"][rel=\"nofollow\"]"],["onclick","[onclick^=\"window.open(\"]","stay"],["id",".display-box"],["onclick","button[onclick^=\"window.open(\"]"],["aria-label","main > section[aria-label]"],["href","a#imagelink[href]"],["href|rel|target","#mv-info > a[target=\"_blank\"]"],["href","#ad-link-location[href]"],["href","body > a"],["data-href","body"],["href","a[href=\"/ai\"]"],["href","a[id][href^='#PleaseDisableAdblock']"],["inert","#k80wrap.k80-split-ads #k80real .k80-protected-fragment[inert]"],["onclick","button#invisibleCaptchaShortlink,a.btn.get-link"],["href",".entry_content p > a[href*='//amzn.to/']"],["href","a[href^=\"https://adv.clickadu.net/\"][onclick]","stay"],["href","a[href^=\"https://go.clickwhore.com/\"][onclick]","stay"],["style",".GalleryPage-bg"],["style",".mail-container[data-widget^=\"https://poczta.interia.pl/widget/\"] > .mail-popup[style]"],["data-item","a[href=\"\"]"],["href",".post-content > article > div > ul > li > a[href^=\"https://it-like.ru/link/\"][data-wpel-link=\"external\"]"],["onclick",".previewhd > a"],["href","a[href^=\"get/\"].setpopupcookie.videoplayerstartbtn"],["href","#videoPlayerContainer a[target=\"_blank\"]"],["href",".page-module__MWgaTG__content > div > a[href][target=\"_blank\"][data-role=\"task\"]"],["style","#map"],["href","#clickfakeplayer"],["data-ad-img|data-ad-target|data-id|data-p|data-cg","#player-wrapper"],["onclick","[onclick^=\"window.open\"]"],["onclick","#direct_link > a[onclick]"],["@keyup.space.window|@click","div"],["onerror","img[onerror=\"this.src='/sample/placeholder.jpg'\"]","stay"],["height","body > iframe[height][width][style]"],["disabled","#submitbutton[disabled]"],["onclick","#play"],["onclick","a[href][id^=\"post-\"][onclick]"],["onclick",".page-title-search > input[type=\"submit\"]"],["target","a[class='btn btn-success btn-lg get-link'][target='_blank']"],["onclick","a[href^=\"download\"][onclick=\"onDownload()\"]"],["href",".article-featured-image > a[href^=\"https://pubads.g.doubleclick.net/\"]"],["href","a[href]#sponsorHref"],["data-settings","body"],["href","div.embed-player > a[class^=\"spla\"]"],["href","div.embed-player > a[href][target*=\"blank\"]"],["onclick","#invisibleCaptchaShortlink"],["style","html"],["href","div[class^=\"page_box_wrapper\"] a[aria-label=\"Download button\"]:not([href*=\"ranoz.gg\"])"],["href",".tlista_rarbgproxy > a[href=\"/freevpn/\"][id]"],["onload","img[onload^=\"location.replace\"]"],["style","body[style=\"visibility: hidden !important;\"]"],["onclick","button#download"],["onclick","div[onclick^=\"redirectToAd\"]"],["href","a[href][id^=\"clickfakeplayer\"]"],["onclick",".yellowBtn"],["disabled","button#link"],["disabled","#previous-slide"],["disabled","#next-slide"],["data-ad","a[data-ad]"],["id","#div-gpt-ad-sidebottom"],["id","#div-gpt-ad-footer"],["id","#div-gpt-ad-pagebottom"],["id","#div-gpt-ad-relatedbottom-1"],["href","#content-area a[href=\"/go.php\"][rel=\"nofollow\"]"],["onclick","body[onclick]"],["onclick","div[onclick^='javascript:window.open']"],["onclick","form[action=\"dodownload.dll\"] > input[onclick*=\"window.open\"]"],["onclick","button[onclick*='window.open(']"],["onclick|href","a[href][onclick^=\"setTimeout(function(){ window.open(\"][onclick*=\"clksite.com\"]"],["value","input#poh[value]"],["href","#home > header a[href^=\"https://\"]"],["onload|onerror|data","head > script[onerror]"],["href|data-ipshover-target|data-ipshover|data-autolink","a[href^=\"https://thumpertalk.com/link/click/\"][target=\"_blank\"]"],["onclick",".post-tape > li > a[href]"],["data-ppcnt_ads|onclick","#main[onclick*=\"__cfRLUnblockHandlers\"]"],["onclick","#btn_download[onclick^=\"window.open\"]"],["onclick","#downLoadLinkButton"],["onclick","a[onclick*=\"window.open\"][data-target*=\"up4ever.download\"]"],["onclick","a[onclick^=\"window.open\"]"],["onclick","#btn_download"],["onclick","a[href*='usercdn.com'][onclick*='window.open(']"],["href","div[x-data=\"adtival\"] a[href][\\@click=\"scroll\"]"],["href",".go_button > a[onclick]"],["target",".attachment_info a[target='_blank'][onclick^='location.href']"],["href","div.playh > a[href][target=\"_blank\"]"],["data-id",".gallery-list > div[itemprop=\"associatedMedia\"] > a[href][data-id]"],["style","body[style^=\"padding-top:\"]"],["href","a[href][data-slot=\"popover-trigger\"]"]];
const run = function removeAttr(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function removeAttr(source, attrs, selector) {
    var applying = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "asap stay";
    if (!attrs) {
      return;
    }
    attrs = attrs.split(/\s*\|\s*/);
    if (!selector) {
      selector = attrs.map((function(attr) {
        return `[${CSS.escape(attr)}]`;
      })).join(",");
    }
    if (!isValidSelector(selector)) {
      logMessage(source, `Invalid selector arg: '${selector}'`);
      return;
    }
    var loggedFailedElems = new WeakSet;
    var rmattr = function rmattr() {
      var nodes = [].slice.call(document.querySelectorAll(selector));
      var removed = false;
      nodes.forEach((function(node) {
        try {
          attrs.forEach((function(attr) {
            if (!node.hasAttribute(attr)) {
              return;
            }
            node.removeAttribute(attr);
            removed = true;
          }));
        } catch (_unused) {
          if (!loggedFailedElems.has(node)) {
            loggedFailedElems.add(node);
            logMessage(source, [ "Failed to remove attributes from element:", node ], false, false);
          }
        }
      }));
      if (removed) {
        hit(source);
      }
    };
    var flags = parseFlags(applying);
    var run = function run() {
      rmattr();
      if (!flags.hasFlag(flags.STAY)) {
        return;
      }
      observeDOMChanges(rmattr, true);
    };
    if (flags.hasFlag(flags.ASAP)) {
      if (document.readyState === "loading") {
        window.addEventListener("DOMContentLoaded", rmattr, {
          once: true
        });
      } else {
        rmattr();
      }
    }
    if (document.readyState !== "complete" && flags.hasFlag(flags.COMPLETE)) {
      window.addEventListener("load", run, {
        once: true
      });
    } else if (flags.hasFlag(flags.STAY)) {
      if (!applying.includes(" ")) {
        rmattr();
      }
      observeDOMChanges(rmattr, true);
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
  function throttle(n, t) {
    var r, e = false, _wrapper4 = function _wrapper() {
      for (var o = arguments.length, u = new Array(o), f = 0; f < o; f++) u[f] = arguments[f];
      e ? r = u : (n(...u), e = true, setTimeout((function() {
        e = false, r && (_wrapper4(...r), r = null);
      }), t));
    };
    return _wrapper4;
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    removeAttr.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "remove-attr", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
