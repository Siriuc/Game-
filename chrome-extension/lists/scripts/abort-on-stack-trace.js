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
const numbers = pickRules({"hosts":{"1337x.to":[0],"1stream.eu":[0],"3dzip.info":[1],"4horlover.com":[2],"4umods.com":[1],"7xm.xyz":[3],"ab.nanacdn.com":[4,5],"abysplayer.xyz":[4,5],"abysscdn.com":[4,5],"abyssplayer.com":[4],"adblockplustape.xyz":[5],"adslink.pw":[2],"advertisertape.com":[5],"afk.guide":[6],"akirabox.com":[7],"akirabox.to":[7],"aktuality.sk":[8],"akuma.moe":[9],"androidowy.pl":[10],"androjungle.com":[2],"anime4i.com":[0],"animeunity.*":[11],"anizle.*":[0],"antiadtape.com":[5],"antiyoutuber.cz":[12],"anysex.com":[13],"apkdelisi.net":[3],"apkdrill.com":[3],"apkmirror.com":[14],"apkmody.fun":[5],"apps2app.com":[15],"aruble.net":[16],"asd.homes":[16],"asd.ink":[16],"asd.pics":[16],"asiaflix.*":[17],"asiaon.top":[3],"asmrfreeplayer.fun":[4,5],"audiotools.blog":[3],"autoscout24.*":[18],"azoranov.com":[2],"badmouth1.com":[19],"bembed.net":[5,20,21],"bestbondagevideos.com":[22],"blackwot.ru":[3],"blessedhornbill.com":[3],"blog.esuteru.com":[19],"blog.livedoor.jp":[19],"brasilsimulatormods.com":[2],"buffsports.io":[0],"buffstreams.app":[0],"callistanise.com":[23],"capo4play.com":[0],"carscoops.com":[19],"cctvwiki.com":[3],"cdn.bg-gledai.*":[24,25],"cdn.gledaitv.*":[24,25],"cehennemstream.xyz":[2],"cety.app":[26],"cgtips.org":[3],"cinecloud.site":[27],"cinefreak.*":[28],"cinefreak.nl":[28],"cloudfam.io":[29],"cloudnestra.com":[30],"cloudnet.one":[31],"cloudorchestranova.com":[0],"coastalvirginiamag.com":[6],"codingstella.com":[10],"coinsbomb.com":[32],"colegialasdeverdad.*":[0],"cool-style.com.tw":[19],"coolrea.link":[5],"cruciverba.it":[19],"cuttyy.com":[0],"daddyhd.com":[5],"daddylive.*":[5],"daddylive3.com":[0],"daemon-hentai.com":[33],"daemonanime.net":[32],"daotranslate.com":[2,3],"datanaukri.com":[6],"denverbroncos.com":[34],"designparty.sx":[35],"djqunjab.in":[3],"dl.surf":[36],"dramaflix.cc":[37],"drivers.plus":[3],"dziennik.pl":[38,19],"e-player-stream.app":[2],"e.mail.ru":[39],"easyvidplayer.com":[40],"ebookhunter.net":[9],"economictimes.com":[38,19],"embedseek.online":[40],"embedsports.top":[0],"embedv.net":[5,20,21],"emptycode.in":[3],"enmods.com":[1],"etnews.com":[19],"eurointegration.com.ua":[19],"everia.club":[32],"evernia.site":[26],"ewrc-results.com":[41],"ewybory.eu":[42],"exe-urls.com":[26],"exposestrat.com":[0],"ext.to":[0],"ezaudiobookforsoul.com":[3],"fapdrop.com":[2],"fcsnew.net":[3],"fdrive.cz":[43],"fembedx.top":[4,5],"fetchfile.me":[32],"filecrypt.cc":[0],"filegajah.com":[2],"filesdownloader.com":[44],"filmefarsi.com":[3],"filmespi.online":[4,5],"filmisub.cc":[3],"filmweb.pl":[45],"flatpanelshd.com":[19],"fmradiofree.com":[38],"forsal.pl":[19],"fourfourtwo.co.kr":[19],"francescopelliccia.it":[2],"frankiepeach.com":[10],"freckledine.net":[0],"freegen.app":[46],"freeproxy.io":[44],"galinhasamurai.com":[2],"gamedrive.org":[3],"gayfor.us":[47],"gaystream.click":[5,20,21],"gazetaprawna.pl":[38,19],"geekermag.com":[10],"gettapeads.com":[5],"glodls.to":[44],"gloria.hr":[19],"go-streamer.net":[5,20,21],"godstoryinfo.com":[3],"goonchan.org":[48],"gorodrabot.by":[49],"gosbagotui.com":[50],"gplastra.co":[3],"gplastra.com":[3],"haxnode.net":[51,2],"hdplayersystem.live":[3],"helisimmer.com":[52],"hentai2read.com":[53],"hentaianimezone.com":[54],"hentaiworld.tv":[55],"heraldm.com":[38],"heureka.cz":[19],"hexupload.net":[5],"highkeyfinance.com":[3],"hihihaha1.xyz":[4,5],"hiraethtranslation.com":[56],"how2electronics.com":[10],"hoyme.jp":[19],"hqq.to":[47],"hunkypinoy.com":[10],"hydrax.net":[4,5],"idlixku.com":[57],"igg-games.com":[58],"imagetotext.info":[38],"indiatimes.com":[38,19],"indratranslations.com":[59],"infinityfree.com":[38],"interfans.org":[60],"internetradio-horen.de":[38],"inven.co.kr":[38,19],"ipamod.com":[2],"ispazio.net":[10],"istreameast.app":[0],"itainews.com":[19],"j-cast.com":[61],"jadukit.com":[3],"jav.re":[62],"javfc2.xyz":[63],"javguard.club":[20,21],"javindo.eu.org":[3],"javxxx.me":[64],"jazbaat.in":[3],"jeeppatriot.com":[38],"jelonka.com":[65],"jeniusplay.com":[2],"jetvid.top":[4,5],"jin115.com":[19],"jouasbgo.com":[50],"jpopsingles.eu":[2,56],"justpaste.top":[2],"kaa.*":[66],"kaa.al":[66],"karanpc.com":[2],"katoikos.world":[3],"kisahdunia.com":[3],"kk24.info":[10],"knaben.xyz":[0],"kreuzwortraetsel.de":[19],"kuponigo.com":[3],"kurakura21.com":[32],"lamire.jp":[19],"laweducationinfo.com":[3],"leakshaven.com":[67],"lilymanga.net":[5],"listeamed.net":[5,20,21],"loadvid.com":[0],"loadx.ws":[2],"luciferdonghua.in":[3],"lulustream.com":[22],"luluvdo.com":[22],"luluvdoo.com":[22],"luluvid.com":[22],"luluvido.com":[22],"luplaylu.com":[22],"magesy.blog":[2],"magicgameworld.com":[3],"mdbekjwqa.pw":[9],"mdiaload.com":[68],"megafire.net":[2],"meilleure-innovation.com":[10],"meteum.ai":[49],"mhdmaxtv.net":[56],"mhdsportstv.com":[56],"missyusa.com":[19],"mixrootmods.com":[3],"mobilanyheter.net":[10],"mobilmania.cz":[69,70],"modhub.us":[19],"motscroises.fr":[19],"mov18plus.cloud":[4,5],"movielair.cc":[71],"moviemaniak.com":[6],"myabandonware.com":[72],"mydaily.co.kr":[19],"mylivewallpapers.com":[2],"mynet.com":[38,19],"myseed.sbs":[16],"nazarickol.com":[4,5],"neowin.net":[73],"news.mail.ru":[39],"newsofx2.com":[74],"noblocktape.com":[5],"novelfull.com":[75],"nsw2u.*":[2,5,76],"nulleb.com":[2,3],"nxbrew.net":[2],"nxsha.*":[48],"nxsha.space":[48],"octavius.mail.ru":[39],"ogladaj.in":[0],"okpeliz.com":[3],"omma.top":[77],"onejav.com":[78],"onlinegdb.com":[38,19],"palabr.as":[19],"panel.freemcserver.net":[79],"pcgameszone.com":[3],"pearos.xyz":[80],"peeplink.in":[9],"petitfute.com":[19],"picrew.me":[19],"pinsystem.co.uk":[2,3],"pistona.xyz":[5,20,21],"pixhost.to":[81],"playembedapi.site":[4,5],"player-cdn.com":[4,5],"player.321movies.xyz":[4,5],"player.malfollado.com":[47],"player4me.online":[40],"playhydrax.com":[4,5],"playzone.cz":[82],"plc247.com":[3],"plc4me.com":[3],"poplinks.sbs":[56],"pornhub-sexfilme.net":[83],"porninblack.com":[3],"pornojenny.net":[83],"pornoleon.com":[83],"pornoxo.com":[84],"powstream.*":[0],"pravda.com.ua":[38,19],"pressian.com":[19],"primewire.tf":[0],"puffytr.com":[0],"qcscertification.com":[3],"radar-map.ru":[85],"radio-australia.org":[38],"radio-danmark.dk":[38],"radio-hrvatska.com":[38],"radio-norge.org":[38],"radio-osterreich.at":[38],"redecanais.in":[0],"redirect-ads.com":[4,5],"refifa.com":[10],"reportera.co.kr":[19],"richitt.com":[2],"rivestream.*":[86],"rockmods.net":[2],"rojadirectaenvivo.pl":[0],"rsgames.xyz":[3],"rubyvidhub.com":[22],"rule34hentai.net":[87,88],"rynekinfrastruktury.pl":[89],"s3.gamepush.com":[90],"sampledrive.in":[56],"sanet.lc":[0],"savefiles.com":[22],"scripcheck.great-site.net":[2],"scriptsrbx.com":[1],"sd4u.net":[91],"seir-sanduk.com":[0],"seriesperu.com":[2],"shaahed4u.net":[91],"shadowcore.ru":[92],"shaheed4u.day":[91],"shaheiid4u.net":[91],"shahheid4u.net":[91],"shhahhed4u.net":[91],"shineads.in":[3],"shineads.org":[2],"shortix.co":[3],"siteget.net":[44],"sitenable.*":[44],"skym3u.top":[93],"smartworld.it":[94,95],"sms24.info":[96],"sms24.me":[96],"snlookup.com":[3],"soccerstreams7.com":[0],"sonixgvn.net":[3,97,98,99,56],"sotwe.com":[100],"souq-design.com":[3],"sourceforge.net":[38],"sportshub.to":[3],"sportsplays.com":[101],"sportsrec.com":[19],"sportsseoul.com":[19],"stbturbo.xyz":[102],"step-tech.pl":[3],"sterham.net":[0],"streamcash.to":[103,104],"streamingnow.mov":[0],"streamruby.com":[22],"strema.top":[105],"superpsx.com":[106],"taodung.com":[2],"tapeadsenjoyer.com":[5],"tapeadvertisement.com":[5],"tapelovesads.org":[5],"tatbiqat.store":[2],"tavernadequadrinhos.com.br":[3],"taxguru.in":[19],"tech5s.co":[3],"techacode.com":[3],"techcentral.co.za":[10],"teksnologi.com":[3],"telewizjada.top":[0,107],"text-compare.com":[38,19],"thecustomrom.com":[3],"theporndude.com":[108],"thepresetsroom.com":[3],"tioplayer.com":[5,20,21],"tiscali.cz":[109],"tkbsen.in":[3],"toyotanation.com":[38],"tportal.hr":[19],"tresdaos.com":[2],"trigonevo.com":[3],"tryigit.dev":[110],"tubereader.me":[96],"tutorialsplanet.net":[2],"tuxnews.it":[3],"tv.latinlucha.es":[2],"tv3monde.com":[2],"tweaksforgeeks.com":[19],"tz.de":[111],"uiiumovie.*":[3],"ukaudiomart.com":[112],"up4fun.top":[22],"upbolt.to":[22],"uploadg.com":[113],"v6embed.xyz":[20,21],"vembed.net":[5,20,21],"veplay.top":[0],"verkaufsoffener-sonntag.com":[19],"vgembed.com":[20,21],"vgfplay.xyz":[5,20,21],"vichitrainfo.com":[3],"vid-guard.com":[5,20,21],"videogamemods.com":[19],"videos.eispop.com":[34],"videos.porndig.com":[34],"videos.pornototale.com":[34],"videos.tybito.com":[34],"vidguardto.xyz":[20,21],"vidlink.pro":[0],"vidneo.cc":[114],"vidnest.io":[115],"vidsonic.net":[116],"vidzer.me":[117],"vietnoiket.com":[3],"vixcloud.*":[11],"voircartoon.com":[2],"walbrzyszek.com":[65],"watchadsontape.com":[5],"watchug.to":[0],"webassistanceita.com":[10],"webcamera.pl":[118],"wemove-charity.org":[3],"wfmz.com":[19],"whats-on-netflix.com":[2],"winfuture.de":[19],"word-grabber.com":[19],"wort-suchen.de":[19],"woxikon.de":[19],"xerifetech.com":[3],"yifysubtitles.ch":[0],"zone-telechargement.*":[0]},"where":[{"address":"^https?:\\/\\/\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\/.*(\\?|&)__cpo=aHR0c","rules":[119]},{"path":"^/$","hosts":["mail.ru"],"rules":[120]}],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["Element.prototype.hasAttribute","isActionAllowedOnElement"],["Object.entries","wp-content"],["document.createElement","adsBlocked"],["document.getElementsByTagName","adsBlocked"],["HTMLElement.prototype.click","_0x"],["String.prototype.charAt","$0"],["Array.prototype.includes","adblockTrigger"],["atob","<anonymous>"],["JSON.parse","showBanner"],["parseInt","_isDelayBetweenExpired"],["document.createElement","doTest"],["setTimeout","runPop"],["String","/uniqueId[\\s\\S]*?Iframe/"],["decodeURI",".<computed>.get"],["document.querySelectorAll","/Object\\.visibleEl[\\s\\S]*?onload|Object\\.vE/"],["document.createElement","abdLoadLibrary"],["document.createElement","probe"],["Math.floor","_insertDirectAdLink"],["document.createElement","HTMLImageElement"],["Object.defineProperty","html-load.com"],["open","_openAd"],["document.createElement","afterOpen"],["$","showADBOverlay"],["document.createElement","startAfterEV1"],["document.querySelector","Modal"],["document.createElement","initBait"],["document.createElement","openPopup"],["Promise","imageProbe"],["String.prototype.toLowerCase","isBot"],["document.createElement","/openAdWithFallback|getNativeApis/"],["atob","_0x"],["document.createElement","runDetection"],["document.createElement","data:text/javascript"],["open","Popunder"],["document.querySelector","checkVisibility"],["navigator.userAgent","_getBrowserCapabilities"],["document.createElement","handleClick"],["document.createElement","loadPopunder"],["document.getElementById","onerror"],["Promise","onSlotRender"],["document.createElement","displayLayer"],["console","onDetected"],["Array.prototype.forEach","applyAdClasses"],["document.getElementById","/detected[\\s\\S]*?check/"],["navigator","Object.isFlashEnabled"],["Array.prototype.filter","HomePageAds"],["Promise.all","runCheck"],["olplayer.error","Be.o.dispatcher.o.dispatcher"],["open","onClick"],["Promise","loadAdvManager"],["Date","PopUnder"],["document.getElementById","fairAdblock"],["String.prototype.indexOf","testImage.onerror"],["open","assets/js/"],["parseInt","doPopunder"],["addEventListener","preparePop"],["DOMTokenList.prototype.contains","manageBodyClasses"],["navigator","detect"],["Date","_0x"],["Promise","runDetection"],["document.querySelector","initDetection"],["navigator","html-load"],["onload","/app.js"],["document.createElement","yes.onclick"],["Array.prototype.forEach","initPopunder"],["Promise","checkDisplayAvailability"],["open","attemptPopup"],["localStorage","openAds"],["document.createElement","/eval|aabcBoot/"],["Element.prototype.insertAdjacentHTML","/Object\\.(go|run|[a-zA-Z0-9]{1,}_[a-zA-Z0-9]{1,})/"],["String.prototype.indexOf","/Object\\.(go|run|[a-zA-Z0-9]{1,}_[a-zA-Z0-9]{1,})/"],["document.createElement","addSponder"],["XMLHttpRequest","putPb"],["btoa","onerror"],["document.createElement","eval"],["setTimeout","_0x"],["XMLHttpRequest","/Te[\\s\\S]*?rr[\\s\\S]*?Xe/"],["console.log","doSecondPop"],["Number","_0x"],["btoa","redirectToSupportPage"],["document.getElementById","mountWall"],["document.addEventListener","loadInstantMessage"],["Element.prototype.appendChild","loadAab"],["document.createElement","loadNeverBlock"],["document.getElementById","loadBannerContent"],["document.getElementById","readLivePaid"],["globalThis","/https?:\\/\\/.{1,2}\\..*\\..{2,3}\\/.*\\/\\d+/"],["getComputedStyle","detectAdblock"],["parseInt","runRotator"],["document.querySelector","wstawVidvertoZaWiadomoscLead"],["document.createElement","checkAdblock"],["document.createElement","runAdBlock"],["document.createElement","checkAboba"],["document.createElement","/checkUBlock|kickUser/"],["document.createElement","_0x"],["Node.prototype.appendChild","/js/min/common.min.js"],["document.createElement","showAdblock"],["setTimeout","/https?:\\/\\/sonixgvn\\.net\\/.*\\.js:|data:text\\/javascript;base64|blocker|crabdance\\.com|\\/ads\\//"],["Object.defineProperty","/https?:\\/\\/sonixgvn\\.net\\/.*\\.js:|data:text\\/javascript;base64|blocker|crabdance\\.com|\\/ads\\//"],["document.getElementById","window.onload"],["String.fromCharCode","/Array\\.map[\\s\\S]*?\\[Symbol\\.replace\\][\\s\\S]*?String\\.replace/"],["XMLHttpRequest","vfT"],["WebAssembly","iwa"],["document.getElementById","show"],["document.createElement","/\\.style\\.setProperty|\\.contentWindow\\.document\\.createElement/"],["open","visitDirectAds"],["document.createElement","data:text/javascript;base64"],["Array","runInPagePush"],["Cookies","initWallpaperScript"],["Element.prototype.querySelectorAll","about:srcdoc"],["console.log","checkAdBlockers"],["globalThis","loader.min.js"],["document.createElement","/as_detect|checkScriptBlocking/"],["Promise","detect"],["document.createElement","onClick"],["document.querySelectorAll","blockVideoCompletely"],["document.getElementById","/adblock/i"],["Promise","setupAdblockGuard"],["document.querySelectorAll","hasAdblockCallback"],["addEventListener","/attachEvent[\\s\\S]*?Popup[\\s\\S]*?register/"],["document.createElement","getSlotByMimic"]];
const run = function abortOnStackTrace(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function abortOnStackTrace(source, property, stack) {
    if (!property || !stack) {
      return;
    }
    var rid = randomId();
    var abort = function abort() {
      hit(source);
      throw new ReferenceError(rid);
    };
    var _setChainPropAccess = function setChainPropAccess(owner, property) {
      var chainInfo = getPropertyInChain(owner, property);
      var {base: base, prop: prop, chain: chain} = chainInfo;
      if (chain) {
        interceptChainProp(owner, prop, chain, _setChainPropAccess);
        return;
      }
      if (!stack.match(/^(inlineScript|injectedScript)$/) && !isValidStrPattern(stack)) {
        logMessage(source, `Invalid parameter: ${stack}`);
        return;
      }
      var descriptorWrapper = Object.assign(getDescriptorAddon(), {
        value: base[prop],
        get() {
          if (!this.isAbortingSuspended && this.isolateCallback(matchStackTrace, stack, (new Error).stack)) {
            abort();
          }
          return this.value;
        },
        set(newValue) {
          if (!this.isAbortingSuspended && this.isolateCallback(matchStackTrace, stack, (new Error).stack)) {
            abort();
          }
          this.value = newValue;
        }
      });
      setPropertyAccess(base, prop, {
        get() {
          return descriptorWrapper.get.call(descriptorWrapper);
        },
        set(newValue) {
          descriptorWrapper.set.call(descriptorWrapper, newValue);
        }
      });
    };
    _setChainPropAccess(window, property);
    window.onerror = createOnErrorHandler(rid).bind();
  }
  function randomId() {
    return Math.random().toString(36).slice(2, 9);
  }
  function setPropertyAccess(e, r, t) {
    var c = Object.getOwnPropertyDescriptor(e, r);
    return !(c && !c.configurable) && (Object.defineProperty(e, r, t), true);
  }
  function getPropertyInChain(e, r) {
    var n = r.indexOf(".");
    if (-1 === n) return {
      base: e,
      prop: r
    };
    var i = r.slice(0, n);
    if (null === e) return {
      base: e,
      prop: i,
      chain: r
    };
    var t = e[i];
    return r = r.slice(n + 1), (e instanceof Object || "object" == typeof e) && isEmptyObject(e) || null === t ? {
      base: e,
      prop: i,
      chain: r
    } : void 0 !== t ? getPropertyInChain(t, r) : (Object.defineProperty(e, i, {
      configurable: true
    }), {
      base: e,
      prop: i,
      chain: r
    });
  }
  function createOnErrorHandler(r) {
    var n = window.onerror;
    return function(e) {
      if ("string" == typeof e && e.includes(r)) return true;
      if (n instanceof Function) {
        for (var t = arguments.length, o = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) o[i - 1] = arguments[i];
        return n.apply(window, [ e, ...o ]);
      }
      return false;
    };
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
  function isValidStrPattern(t) {
    try {
      return toRegExp(t), !0;
    } catch (t) {
      return false;
    }
  }
  function matchStackTrace(e, t) {
    if (!e || "" === e) return true;
    var r = backupRegExpValues();
    if (shouldAbortInlineOrInjectedScript(e, t)) return r.length && r[0] !== RegExp.$1 && restoreRegExpValues(r), 
    true;
    var n = toRegExp(e), a = t.split("\n").slice(2).map((function(e) {
      return e.trim();
    })).join("\n");
    return r.length && r[0] !== RegExp.$1 && restoreRegExpValues(r), getNativeRegexpTest().call(n, a);
  }
  function getDescriptorAddon() {
    return {
      isAbortingSuspended: false,
      isolateCallback(r) {
        this.isAbortingSuspended = true;
        try {
          for (var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), t = 1; t < e; t++) n[t - 1] = arguments[t];
          var i = r(...n);
          return this.isAbortingSuspended = !1, i;
        } catch (r) {
          var s = randomId();
          throw this.isAbortingSuspended = false, new ReferenceError(s);
        }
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
  function isEmptyObject(t) {
    return 0 === Object.keys(t).length && !t.prototype;
  }
  function getNativeRegexpTest() {
    var t = Object.getOwnPropertyDescriptor(RegExp.prototype, "test"), e = null == t ? void 0 : t.value;
    if (t && "function" == typeof t.value) return e;
    throw new Error("RegExp.prototype.test is not a function");
  }
  function shouldAbortInlineOrInjectedScript(t, i) {
    var r = "inlineScript", n = "injectedScript", isInlineScript = function isInlineScript(t) {
      return t.includes(r);
    }, isInjectedScript = function isInjectedScript(t) {
      return t.includes(n);
    };
    if (!isInlineScript(t) && !isInjectedScript(t)) return false;
    var e = window.location.href, s = e.indexOf("#");
    -1 !== s && (e = e.slice(0, s));
    var c = i.split("\n").slice(2).map((function(t) {
      return t.trim();
    })).map((function(t) {
      var i, s = /(.*?@)?(\S+)(:\d+)(:\d+)\)?$/.exec(t);
      if (s) {
        var c, l, a = s[2], u = s[3], o = s[4];
        if (null !== (c = a) && void 0 !== c && c.startsWith("(") && (a = a.slice(1)), null !== (l = a) && void 0 !== l && l.startsWith("<anonymous>")) {
          var d;
          a = n;
          var f = void 0 !== s[1] ? s[1].slice(0, -1) : t.slice(0, s.index).trim();
          null !== (d = f) && void 0 !== d && d.startsWith("at") && (f = f.slice(2).trim()), 
          i = `${f} ${a}${u}${o}`.trim();
        } else i = a === e ? `${r}${u}${o}`.trim() : `${a}${u}${o}`.trim();
      } else i = t;
      return i;
    }));
    if (c) for (var l = 0; l < c.length; l += 1) {
      if (isInlineScript(t) && c[l].startsWith(r) && c[l].match(toRegExp(t))) return true;
      if (isInjectedScript(t) && c[l].startsWith(n) && c[l].match(toRegExp(t))) return true;
    }
    return false;
  }
  function backupRegExpValues() {
    try {
      for (var r = [], e = 1; e < 10; e += 1) {
        var a = `$${e}`;
        if (!RegExp[a]) break;
        r.push(RegExp[a]);
      }
      return r;
    } catch (r) {
      return [];
    }
  }
  function restoreRegExpValues(e) {
    if (e.length) try {
      var r = "";
      r = 1 === e.length ? `(${e[0]})` : e.reduce((function(e, r, t) {
        return 1 === t ? `(${e}),(${r})` : `${e},(${r})`;
      }));
      var t = new RegExp(r);
      e.toString().replace(t, "");
    } catch (e) {
      var n = `Failed to restore RegExp values: ${e}`;
      console.log(n);
    }
  }
  function interceptChainProp(t, n, e, c) {
    var i;
    try {
      i = t[n];
    } catch (t) {
      i = void 0;
    }
    Object.defineProperty(t, n, {
      get: function get() {
        return i;
      },
      set: function set(t) {
        i = t, t instanceof Object && c(t, e);
      }
    });
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    abortOnStackTrace.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "abort-on-stack-trace", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
