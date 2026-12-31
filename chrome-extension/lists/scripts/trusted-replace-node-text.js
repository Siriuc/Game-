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
const numbers = pickRules({"hosts":{"0cbcq8mu.com":[0],"0deh.com":[0],"0hn75.icu":[0],"0vg9r.com":[0],"10short.com":[1],"10short.pro":[2],"1337x.*":[3],"1337x.fyi":[4],"1337x.pro":[4,3],"1bdz3.world":[0],"1cloudfile.com":[5,6,7],"222i8x.lol":[0],"26efp.com":[0],"279kzq8a4lqa0ddt7sfp825b0epdl922oqu6.fun":[0],"2aozkkm.sbs":[0],"2d6ux.info":[0],"398fitus.com":[0],"3d-hentai.co":[8],"3d-porn.org":[8],"3ixcf45.cfd":[0],"4k2h4w04.xyz":[0],"5gxno.info":[0],"5mgz1.com":[0],"5rr03ujky5me3sjzvfosr6p89hk6wd34qamf.fun":[0],"5v5world.co":[9],"6jlvu.com":[0],"6v254h9v.xyz":[0],"76078rb.sbs":[0],"9n8o.com":[0],"9sblog.com":[10,11,12,13],"ab.nanacdn.com":[14,15,16],"abysplayer.xyz":[14,15,16],"abysscdn.com":[14,15,16],"abyssplayer.com":[14,15,16],"adultdeepfakes.com":[17],"americanstylo.com":[10,11,12,13],"aov-news.com":[9],"asmrfreeplayer.fun":[14,15,16],"authenticateme.xyz":[18],"be43473e.fun":[0],"beautifulfashionnailart.com":[10,11,12,13],"bf0skv.org":[0],"bowfile.com":[5,6,7],"boyplus.net":[19,20,21],"brr-69xwmut5-moo.com":[0],"burgerpixel.net":[9],"bussyhunter.com":[22],"bxpway.org":[0],"bysezoxexe.com":[0],"c1z39.com":[0],"camwh.com":[23],"camwhores.video":[24],"cdn.stagatvfiles.com":[25],"cinefreak.*":[26],"cinefreak.nl":[26],"cloudfam.io":[27],"csyildizi.com":[10,11,12,13],"dadinthemaking.com":[10,11,12,13],"dailyuploads.net":[28],"demolandia.net":[29],"dismz4n3wp6xnr3.org":[0],"djbassking.club":[10,11,12,13],"djx10.org":[0],"embedme.*":[0],"emturbovid.com":[30],"eroasmr.com":[8],"f16px.com":[0],"f51rm.com":[0],"f75s.com":[0],"fdvzg.world":[0],"fembedx.top":[14,15,16],"file-1bl9ruic-moon.com":[0],"file-mi11ljwj-embed.com":[0],"filemirage.com":[31],"filemoon-j0l2wxjk.com":[0],"filemoon.*":[0],"filexstream.sujanbotx.workers.dev":[32],"filmespi.online":[14,15,16],"findjav.com":[30],"finfang.*":[0],"fle-2ggdmu8q-moo.com":[0],"fle-rvd0i9o8-moo.com":[0],"fmoonembed.*":[0],"forum.release-apk.com":[33],"fpgvjbo5k8c8rd.org":[0],"fplstatistics.com":[34],"fu-4u3omzw0.nl":[0],"fuckingfast.co":[35],"fullboys.com":[36,37],"games.greatergood.com":[38],"get4all.org":[39,40],"giphy.com":[41,42],"glowandglamcorner.com":[10,11,12,13],"hellnaw.*":[0],"hentai-moon.com":[24],"hi0ti780.fun":[0],"hihihaha1.xyz":[14,15,16],"homepander.com":[9],"huzi6or1.fun":[0],"hydrax.net":[14,15],"ikugay.com":[43],"in91vip.win":[44],"indopanas.cyou":[45],"infinityscans.net":[46,47],"infinityscans.org":[46,47],"infinityscans.xyz":[46,47],"iptvpulse.top":[48,49,50],"iq9jhehu.fun":[0],"iqksisgw.xyz":[0],"javggvideo.xyz":[30],"jetvid.top":[14,15,16],"jmzkzesy.xyz":[0],"k6i7b.org":[0],"katfile.*":[51,52],"koramaup.com":[5,6,7],"kzjou.com":[0],"l1afav.net":[0],"l455o.com":[0],"lewdgames.to":[53],"listofthis.com":[10,11,12,13],"live-tv-channels.org":[54],"magnetdl.app":[55],"magnetdl.co":[55],"mail.yahoo.com":[56],"mamahawa.com":[2],"mealold.com":[10,11,12,13],"mee-cccdoz45.com":[0],"mee-x63tvple.com":[0],"meong.club":[57],"modporn.com":[58],"moo-teau4c9h-mkay.com":[0],"moon-4uemks89-embed.com":[0],"moon-fm43w1qv.com":[0],"moon-kg83docx.com":[0],"moonembed.*":[0],"moonfile-62es3l9z.com":[0],"mov18plus.cloud":[14,15,16],"my4w.com":[0],"myanimelist.net":[59],"mylocation.org":[60],"n1mwq.org":[0],"nanaplayer.net":[61],"nangcuc.*":[62],"nangcuc.cv":[62],"narto-drama.com":[63],"nazarickol.com":[15,16],"newselab.com":[10,11,12,13],"nidbdcheck.com":[10,11,12,13],"nontonx.com":[64,65,66,67,68,69],"nptsr.live":[0],"nslhm80.cfd":[0],"nzn3.org":[0],"online-fix.me":[70],"pasflav.online":[10,11,12,13],"pelisplus-oficial.com":[55],"phineypet.com":[10,11,12,13],"pimpbunny.com":[24,71],"playembedapi.site":[14,15,16],"player-cdn.com":[15,16],"player.321movies.xyz":[15,16],"playhydrax.com":[14,15,16],"porn4fans.com":[22,24],"porn4fans.me":[24],"prospectmagazine.co.uk":[72],"pyy79.art":[0],"qa2h.com":[0],"redirect-ads.com":[15,16],"redketchup.io":[73],"rupertisdivingintoocean.com":[0],"s3qf2.fun":[0],"semprefi-hdm6l8jq.fun":[0],"sexallarab.com":[74],"skym3u.top":[75,76,77],"sosalkino.*":[24],"sosalkino.city":[24],"stbturbo.xyz":[30],"stephenking-c8bxyhnp.fun":[0],"streamflash.sx":[78],"summonersky.com":[9],"themezon.net":[79],"thothd.com":[24],"tiesraides.lv":[80],"tikmate.app":[81,82,83],"titulky.com":[84,85,86],"tpz6t.com":[0],"tragtorr.in":[87],"trailerhg.xyz":[30],"turboplayers.xyz":[30],"turbovid.vip":[30],"turtleviplay.xyz":[30],"u6lyxl0w.xyz":[0],"uaeboy.ae":[10,11,12,13],"uthr5j7t.com":[0],"vectorizer.kiwi":[88],"vidload.online":[89],"vqjhqcfk.fun":[0],"web.epalovo.com":[24],"wirtualnemedia.pl":[90],"workora.space":[91,92],"www.wp.pl":[93],"xcoic.com":[0],"xmegadrive.com":[24],"xnhau.*":[24],"xnhau.pics":[24],"xnxx-ru.com":[94],"xnxx.*":[94],"xnxx.com":[94],"xnxx.tv":[94],"xztgl.com":[0],"ybspw.com":[0],"z12z0vla.*":[0],"z1ekv717.fun":[0],"z4h4.com":[0],"zjet7.com":[0],"zpjid.com":[0]},"where":[{"address":"^https:\\/\\/[0-9a-z]{5}[0-9a-z]?[0-9a-z]?[0-9a-z]?\\.[a-z]{2}[a-z]?[a-z]?[a-z]?\\/[0-9a-z-]+\\/[0-9A-Za-z]{12}[0-9A-Za-z]*\\?ref(erer)?=","rules":[0]},{"path":"/vp","hosts":["video4k.cc"],"rules":[95]}],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["script","AdblockCheck","/AdblockCheck\\.on\\(!0,adBlockDetected\\)/","AdblockCheck.on(!0,adBlockUndetected)"],["script","openLink","/window.location.href = '.*?';/",""],["script","/function openLink\\(\\)[\\s\\S]*?window\\.location\\.href/","/(function openLink\\(\\)[\\s\\S]*?)window\\.location\\.href.*;/","$1"],["script","window.open","/window\\.location=addUrl;/g",""],["script","window.open","/window\\.location\\.replace\\(urlRandom\\);/g",""],["script","/getNextDownloadPageLink|download-timer/","200===r.status","!0"],["script","/getNextDownloadPageLink|download-timer/","return r.responseText","return `a.getAttribute(\"data-ad-client\")||\"\"`"],["script","/getNextDownloadPageLink|download-timer/","/\\.count>=.+?\\?/",".count>=0?"],["script","fluidPlayer","/(\"vastTag\": \")[\\s\\S]*?(\",)/g","$1$2"],["script","adstep","/select_page \\+ Math\\.floor\\(\\(select_page - 1\\)\\/adstep\\) \\+ 1/g","select_page"],["script","innerHTML","/== ?'IFRAME'/","== 'BODY'"],["script","innerHTML","!document.hasFocus()","document.hasFocus()"],["script","innerHTML","/document\\.hasFocus\\(\\)===?false/","document.hasFocus()"],["script","getRandomSite","window.location.href = randomSite;",""],["script","AdBlock","isNoAds=!1","isNoAds=!0"],["script","createElm","createElm.click();",""],["script","track.window","/track.window >= \\d+/","false"],["script","flashvars","const flashvars =","var flashvars ="],["script","displayVerificationResult","/if \\(blocked\\) return displayVerificationResult\\(.*?\\);/",""],["script","kt_player","/video_click_url/g","novideo_click_url"],["script","kt_player","/video_alt_url/g","novideo_alt_url"],["script","kt_player","/popunder_/g","nopopunder_"],["script","protect_block","/protect_block.*?\\,/",""],["script","kt_player","/popunder_url: '.*?'/","popunder_url: ''"],["script","kt_player.swf","/\\badv_/g","noadv_"],["script","redirectToTelegramAndDownload","window.open(telegramChannelLink, '_blank');",""],["script","clickStep","clickStep = 1","clickStep = 2"],["script","adblockTriggered","if (source === 'server_proxy')","if (source !== 'server_proxy')"],["script","#downloadbtn","if(adEnable)","if(!0)"],["script","downloadBtn","if (baitBlocked || !adOk || isIncognito || isBrave)","if(!1)"],["script","openNewTab","/openNewTab[(]\".*?\"[)]/g","null"],["script","window.open(","/if *\\(!1 *=== *[a-z]+ * \\|\\| *void *0 *=== *[a-z]+\\.count *\\)/","if (false)"],["script","checkAdBlock","/if \\((adBlockDetected|isBlocked)\\)/g","if(!1)"],["script","window.getComputedStyle","/\\(\\n.*?window\\.getComputedStyle[\\s\\S]*?\\) \\?/","(!0) ?"],["script","_0x","/(var _0x\\w+10) = 0;/","$1 = 1;"],["script","download","let seen = false","let seen = true"],["script","full-video","timeLeftfull > 0","false"],["script","full-video","/timefull == \\d/","true"],["script","__INITIAL_STATE__","/\"isAdBlockerEnabled\":true/","\"isAdBlockerEnabled\":false"],["script","networkAdBlocked","if (isBaitBlocked()) return true","if (isBaitBlocked()) return false"],["script","networkAdBlocked","if (networkAdBlocked()) return true","if (networkAdBlocked()) return false"],["script","banner_image","/\"htlAds\\\\\":\\[\\\\\".{1,5}\\\\\".*?\\]/","\"htlAds\\\":[]"],["script","banner_image","\"hasTopLeaderboardAd\\\":true","\"hasTopLeaderboardAd\\\":false"],["script","clickCount","if (clickCount < maxClicks)","if (clickCount > maxClicks)"],["script","detectAdsenseBlock","/if \\(isAdsenseBlocked\\)/","if (!isAdsenseBlocked)"],["script","prerollPlayed","/let (prerollPlayed|prerollActive)/g","var $1"],["script","catch","/catch\\(.{1,20}\\)\\{.{1,200}window\\[_0x.{1,20}\\]\\(\\);}/","catch(e){}"],["script","catch","/catch\\(.{1,20}\\)\\{.{1,2000}window\\[.stop.\\]\\(\\);}/","catch(e){}"],["script","startAntiCheatTimer","if (!document.hidden)","if (!1)"],["script","startAntiCheatTimer","/adWindow = window.open.*?;/","adWindow = true;"],["script","startAntiCheatTimer","timeLeft--;","timeLeft--;try{timerDisplay.innerText = timeLeft;}catch(e){}"],["script","adEnable","/if\\s?\\(adEnable\\)/g","if(!0)"],["script","download_click","/if\\s?\\(download_click\\s?==\\s?false\\)/g","if(!1)"],["script","vastSource","/vastSource:'.*?'/","vastSource:''"],["script","adsbygoogle.js","/&&!!.\\.headers\\.get\\(\"Content-Length\"\\)/",""],["script","urlRandom","/window\\.location\\.replace\\(urlRandom\\);/g",""],["script","/App(State|BootstrapData) = /","/\"(ads|pencilAd|secondPencilAd|thirdPencilAd|infinitePencilAd|searchAd|secondSearchAd|additionalPencilAdWithSearchAd|sameSearchAdOnSecondPencil|adshieldAdblockRecovery|adshieldNativeAdRecovery)\":true/g","\"$1\":false"],["script","_0x","if(!clicked)","if(!1)"],["script","getEmbed","/adv_pre_src: \\'https:\\/\\/modporn\\.com.*mp4/","adv_pre_src: '"],["style","body:is(:not(.ownlist))","/body:is\\(:not\\(\\.ownlist\\)\\) \\{ background-color: #[A-Z0-9]+;/g",""],["td","","(change)",""],["script","playerads","object.advertising","object.adv"],["script","skipTvcAd","function skipTvcAd()","skipTvcAd();function skipTvcAd()"],["script","adsShowModeTime","/const (adsShowModeTime|hilltopDirectLinkConsentRequired) = true;/g","const $1 = false;"],["script","values","/if \\(!+Object\\.values.*?return (Boolean\\(false\\)|!true);/g","return true;"],["script","values","/if \\(Object\\.values.*?return false;/g","return true;"],["script","toString","/if \\([a-zA-Z\\d]+\\(\\)\\) \\{/g","if(!0){"],["script","toString","/!results\\.bait \\|\\| !results\\.rum \\|\\| !results\\.recaptcha/!1/g","!1"],["script","toString","/if \\(!.+\\(\\)\\) return;/g",""],["script","toString","/if \\(.\\.. === null\\) return;/g",""],["#text","РЕКЛАМНЫЙ БЛОК:","РЕКЛАМНЫЙ БЛОК:",""],["script","getEmbed","/adv_pre_src: \\'https:\\/\\/pimpbunny\\.com.*mp4/","adv_pre_src: '"],["script","stickyOffset","/const ad = document\\.getElementById\\(.*;/","const ad = document.getElementById(\"menuToggle\");"],["script","downloadTimeout","/(this\\..=.\\..)\\?\\d0:0\\)/","$1?0:0)"],["script","kt_player.swf","popunder_url:","nopopunder_url:"],["script","startSecureTimer","if (document.hidden || document.visibilityState === 'hidden')","if (!0)"],["script","startSecureTimer","/adWindow = window.open.*?;/","adWindow = true;"],["script","startSecureTimer","timeLeft--;","timeLeft--;try{timerDisplay.innerText = timeLeft;}catch(e){}"],["script","adOverlay","playerUnlocked = false","playerUnlocked = true"],["script","window.open(","/window\\.open\\(/g","//window.open("],["script","VideoJsPlayer","vid.vast({","//vid.vast({"],["script","Object.keys","document.getElementById(`download-hd-${data.id}`).remove();",""],["script","downloadHD(this)",".adsbygoogle-noablate","body"],["script","function downloadHD","/(function downloadHD\\(obj\\) {)[\\s\\S]*?(datahref.*)[\\s\\S]*?(window.location.href = datahref;)[\\s\\S]*/","$1$2$3}"],["script","setDebugCookie","/const sfu/g","return;const sfu"],["script","noadbl","/let( +)noadbl( *)=( *)(0|1)( *)\\*?( *)(false( *))?;/","let noadbl=1;"],["script","$.get",":noadbl",":1"],["script","function getCookie","/html: \\$\\('#yandex_rtb_R-A-.*?'\\)\\.html\\(\\)/","html: '<div></div>'"],["script","messageHTML","if (typeof adsbygoogle === 'undefined')","if (typeof adsbygoogle !== 'undefined')"],["script","PLAYER_CONFIG","\"popup_enabled\":1","\"popup_enabled\":0"],["script","__INIT_CONFIG__","/var sc=document\\.currentScript;/g","var sc=document.currentScript;try{const pN=sc.parentNode;if(pN&&!pN.matches(\"body\")){pN.style.display=\"none\";}}catch(e){}"],["script","playContent","/let seconds = \\d+;/","let seconds = 0;"],["script","playContent","/(function playContent\\(\\) \\{[\\s\\S]*?adMessage[\\s\\S]*?\\})/","$1;playContent();"],["script","slotNumber ===","var element = sc.previousElementSibling;","var element = sc.previousElementSibling; element.style.display = \"none\";"],["script","html5player","if (typeof html5player.setupVideo === 'function')","if (false)"],["script","setTimeout","/10010/","1"]];
const run = function trustedReplaceNodeText(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function trustedReplaceNodeText(source, nodeName, textMatch, pattern, replacement) {
    var fixQuotes = function fixQuotes(str) {
      if (typeof str !== "string") {
        return str;
      }
      return str.replace(/\\'/g, "'").replace(/\\"/g, '"');
    };
    var fixedPattern = fixQuotes(pattern);
    var fixedReplacement = fixQuotes(replacement);
    var {selector: selector, nodeNameMatch: nodeNameMatch, textContentMatch: textContentMatch, patternMatch: patternMatch} = parseNodeTextParams(nodeName, textMatch, fixedPattern);
    for (var _len = arguments.length, extraArgs = new Array(_len > 5 ? _len - 5 : 0), _key = 5; _key < _len; _key++) {
      extraArgs[_key - 5] = arguments[_key];
    }
    var shouldLog = extraArgs.includes("verbose");
    var handleNodes = function handleNodes(nodes) {
      return nodes.forEach((function(node) {
        var shouldReplace = isTargetNode(node, nodeNameMatch, textContentMatch);
        if (shouldReplace) {
          if (shouldLog) {
            var originalText = node.textContent;
            if (originalText) {
              logMessage(source, `Original text content: ${originalText}`);
            }
          }
          replaceNodeText(source, node, patternMatch, fixedReplacement);
          if (shouldLog) {
            var modifiedText = node.textContent;
            if (modifiedText) {
              logMessage(source, `Modified text content: ${modifiedText}`);
            }
          }
        }
      }));
    };
    if (document.documentElement) {
      handleExistingNodes(selector, handleNodes);
    }
    observeDocumentWithTimeout((function(mutations) {
      return handleMutations(mutations, handleNodes);
    }));
  }
  function observeDocumentWithTimeout(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
      subtree: true,
      childList: true
    }, n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4, o = new MutationObserver((function(n, o) {
      o.disconnect(), e(n, o), o.observe(document.documentElement, t);
    }));
    o.observe(document.documentElement, t), "number" == typeof n && setTimeout((function() {
      return o.disconnect();
    }), n);
  }
  function handleExistingNodes(e, n, o) {
    [ document ].forEach((function(o) {
      return function(o) {
        if ("#text" === e) {
          var r = nodeListToArray(o.childNodes).filter((function(e) {
            return e.nodeType === Node.TEXT_NODE;
          }));
          n(r);
        } else {
          var t = nodeListToArray(o.querySelectorAll(e));
          n(t);
        }
      }(o);
    }));
  }
  function handleMutations(n, d, e, o) {
    var t = getAddedNodes(n);
    d(t);
  }
  function replaceNodeText(e, t, n, r) {
    var {textContent: a} = t;
    if (a) {
      var i = a.replace(n, r);
      if ("SCRIPT" === t.nodeName) i = getTrustedTypesApi(e).createScript(i);
      t.textContent = i, hit(e);
    }
  }
  function isTargetNode(e, t, n) {
    var {nodeName: o, textContent: s} = e, a = o.toLowerCase();
    return null !== s && "" !== s && (t instanceof RegExp ? t.test(a) : t === a) && (n instanceof RegExp ? n.test(s) : s.includes(n));
  }
  function parseNodeTextParams(t, e) {
    var a, n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, r = "/", s = !(t.startsWith(r) && t.endsWith(r)), o = s ? t : "*", h = s ? t : toRegExp(t), i = e.startsWith(r) ? toRegExp(e) : e;
    return n && (a = n.startsWith(r) ? toRegExp(n) : n), {
      selector: o,
      nodeNameMatch: h,
      textContentMatch: i,
      patternMatch: a
    };
  }
  function logMessage(e, o) {
    var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], a = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3], {name: n, verbose: g} = e;
    if (r || g) {
      var i = console.log;
      a ? i(`${n}: ${o}`) : Array.isArray(o) ? i(`${n}:`, ...o) : i(`${n}:`, o);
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
  function nodeListToArray(r) {
    for (var n = [], o = 0; o < r.length; o += 1) n.push(r[o]);
    return n;
  }
  function getAddedNodes(d) {
    for (var e = [], r = 0; r < d.length; r += 1) for (var {addedNodes: n} = d[r], o = 0; o < n.length; o += 1) e.push(n[o]);
    return e;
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
  function getTrustedTypesApi(t) {
    var r, e = null == t || null === (r = t.api) || void 0 === r ? void 0 : r.policy;
    if (e) return e;
    var n = "AGPolicy", i = window.trustedTypes, u = !!i, c = {
      HTML: "TrustedHTML",
      Script: "TrustedScript",
      ScriptURL: "TrustedScriptURL"
    };
    if (!u) return {
      name: n,
      isSupported: u,
      TrustedType: c,
      createHTML: function createHTML(t) {
        return t;
      },
      createScript: function createScript(t) {
        return t;
      },
      createScriptURL: function createScriptURL(t) {
        return t;
      },
      create: function create(t, r) {
        return r;
      },
      getAttributeType: function getAttributeType() {
        return null;
      },
      convertAttributeToTrusted: function convertAttributeToTrusted(t, r, e) {
        return e;
      },
      getPropertyType: function getPropertyType() {
        return null;
      },
      convertPropertyToTrusted: function convertPropertyToTrusted(t, r, e) {
        return e;
      },
      isHTML: function isHTML() {
        return false;
      },
      isScript: function isScript() {
        return false;
      },
      isScriptURL: function isScriptURL() {
        return false;
      }
    };
    var o = i.createPolicy(n, {
      createHTML: function createHTML(t) {
        return t;
      },
      createScript: function createScript(t) {
        return t;
      },
      createScriptURL: function createScriptURL(t) {
        return t;
      }
    }), createHTML = function createHTML(t) {
      return o.createHTML(t);
    }, createScript = function createScript(t) {
      return o.createScript(t);
    }, createScriptURL = function createScriptURL(t) {
      return o.createScriptURL(t);
    }, create = function create(t, r) {
      switch (t) {
       case c.HTML:
        return createHTML(r);

       case c.Script:
        return createScript(r);

       case c.ScriptURL:
        return createScriptURL(r);

       default:
        return r;
      }
    }, p = i.getAttributeType.bind(i), T = i.getPropertyType.bind(i), s = i.isHTML.bind(i), a = i.isScript.bind(i), f = i.isScriptURL.bind(i);
    return {
      name: n,
      isSupported: u,
      TrustedType: c,
      createHTML: createHTML,
      createScript: createScript,
      createScriptURL: createScriptURL,
      create: create,
      getAttributeType: p,
      convertAttributeToTrusted: function convertAttributeToTrusted(t, r, e, n, i) {
        var u = p(t, r, n, i);
        return u ? create(u, e) : e;
      },
      getPropertyType: T,
      convertPropertyToTrusted: function convertPropertyToTrusted(t, r, e, n) {
        var i = T(t, r, n);
        return i ? create(i, e) : e;
      },
      isHTML: s,
      isScript: a,
      isScriptURL: f
    };
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    trustedReplaceNodeText.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "trusted-replace-node-text", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
