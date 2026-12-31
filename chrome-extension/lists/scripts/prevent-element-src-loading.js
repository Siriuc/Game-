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
const numbers = pickRules({"hosts":{"10.com.au":[0],"10play.com.au":[0],"13tv.co.il":[1],"15.235.145.185":[2],"1shortlink.com":[3],"23dfbfad8cb2-stremio-addon-superflix.baby-beamup.club":[4],"321movies.xyz":[5],"3dsfree.org":[2],"3dtuning.com":[3],"4meplayer.pro":[6],"ads.luarmor.net":[2],"adxcel.io":[7],"aimtuto.com":[2],"alphatv.gr":[6],"animeshqip.uns.bio":[6],"anisearch.*":[8],"apkmoddone.com":[9,10],"app.khaddavi.net":[11],"appleware.dev":[12],"apply.gokiwi.in":[3],"as9u7bgh9.com":[13],"asiaon.top":[12,14],"azrhymes.com":[15],"bbc.com":[16],"bdstream.site":[12,2],"be7alat.site":[17],"beatsnoop.com":[2],"beaumontenterprise.com":[18],"beeduballs.com":[2],"bembed.net":[19],"best-links.org":[20],"bestbookbuddies.com":[2],"bigbuttshubvideos.com":[6],"bigrapidsnews.com":[18],"blewdiffera3j2.*":[21],"bonsaiprolink.*":[2],"byteswifts.com":[2],"calyro.biz":[13],"cdnstream.top":[6],"certificateland.com":[3],"channel4.com":[22],"channel5.com":[23],"cheapou.site":[17],"chron.com":[18],"claimcoin.in":[24],"clarksonathletics.com":[6],"client.falixnodes.net":[25],"cloudfam.io":[26],"coflix.upn.one":[6],"coivl.net":[2],"convert.guru":[2],"cozadzien.pl":[27],"csyildizi.com":[7],"ctinsider.com":[18],"ctpost.com":[18],"currentcolorq2dv.*":[21],"cuttty.com":[28],"daemonanime.net":[29],"dailyrevs.com":[3],"darientimes.com":[18],"dashboard.videograph.ai":[6],"deejay.it":[30,31],"determinemousecshe.*":[21],"dgb.lol":[32],"differenceprimitive85p.*":[21],"digitalmusicnews.com":[33],"djbassking.club":[7],"dl4all.online":[17],"doods.to":[34],"dotacoach.gg":[35],"easyvidplayer.com":[6],"elahmad.org":[3],"elevensports.pl":[6],"embed4me.com":[6],"embedv.net":[19],"etnowpolymers.com":[2],"ewrc-results.com":[2],"ewrc.cz":[2],"exeygo.com":[28],"expressnews.com":[18],"ezplayer.me":[6],"fcportables.com":[36],"femina.in":[2],"fhjabs.com":[13],"filecatchers.com":[36],"filmfare.com":[2],"firestream.to":[37],"fitnessplanss.com":[38],"flixcdn.cyou":[6],"foodtechnos.in":[2],"forgee.xyz":[17],"freemilf.org":[39],"fuelfix.com":[18],"fullboys.com":[40],"functioncube.com":[3],"fxmag.pl":[2],"g8w90qhngo.com":[13],"gameflare.cam":[17],"gamehub.cam":[17],"gameland.click":[17],"gamesera.online":[17],"gamesmain.xyz":[2],"gamevault.cam":[17],"gamingbible.com":[41],"gaqghe.com":[13],"gasobni.com":[13],"geekweek.pl":[6],"geotastic.net":[42],"get-to.link":[43],"ghbrisk.com":[6],"girisheducation.in":[2],"go-streamer.net":[19],"gobsao8u.com":[13],"godtspeed.xyz":[3],"goodhomes.co.in":[2],"gooqlevideo.com":[44],"goqbiqgfas.com":[13],"gpblog.com":[45],"grazia.co.in":[2],"greenwichtime.com":[18],"gulftech.live":[17],"hawsa.site":[17],"hegra.cam":[17],"hegry.site":[17],"helisimmer.com":[46],"hidencloud.com":[47],"hitbits.io":[48],"hlsfast.com":[6],"homebasis4d.*":[21],"hot-sex-photos.com":[39],"hotdebrid.com":[49],"houstonchronicle.com":[18],"hqq.ac":[50,51],"html5.gamedistribution.com":[2],"ijubes.com":[2],"interest.co.nz":[52],"iodonna.it":[6],"ipla.tv":[6],"irishradiolive.com":[53],"isekaitube.cfd":[6],"ittoolspack.com":[2],"javboys.upn.one":[6],"javlion.xyz":[6],"jhdanime.com":[6],"joyarcade.cam":[17],"ka3boly.site":[17],"kalosha.site":[17],"katfile.online":[3],"kbjfree.com":[54],"keran.co":[2],"kpopflac.xyz":[3],"krosno112.pl":[27],"ladbible.com":[41],"lakecountystar.com":[18],"lascimmiapensa.com":[6],"lastampa.it":[55],"leadmorning4ivn.*":[21],"lightnovelpub.com":[56],"lightnovelpub.vip":[56],"lightnovelspot.com":[56],"limiteddollqjc.*":[21],"linelocatemfsn.*":[21],"lineup11.net":[57,58],"linkvertise.com":[59],"listeamed.net":[19],"live-streamfootball.*":[21],"livemint.com":[2],"lmtonline.com":[18],"lustesthd.*":[2],"luvsquad-links.com":[20],"maftou7.site":[17],"mal3oub.site":[17],"manisteenews.com":[18],"mar3a.site":[17],"marcmello.site":[17],"markiza.sk":[60],"marshoush.site":[17],"mastaba.site":[17],"masterenjoyao.*":[21],"max1382.com":[61,62],"mdbmax.com":[2],"mealold.com":[7],"media.cms.markiza.sk":[63,64],"megane.com.pl":[2],"michigansthumb.com":[18],"middletownpress.com":[18],"midiplayer.ehubsoft.net":[65],"migration.cam":[17],"milfordmirror.com":[18],"mindmotion93y8.*":[21],"mintmanga.com":[3],"missavtv.com":[3],"misterdonghua.in":[64],"mjakmalopolska.pl":[27],"moctale.in":[2],"monafes.site":[17],"monkeynecktj4w.*":[21],"moshakes.site":[17],"mrt.com":[18],"mtv.co.uk":[66],"mtv.de":[66],"mtv.it":[66],"mtvema.com":[66],"muhager.site":[17],"multishows.top":[2],"myfilmyzilla.com":[2],"myfutanari.com":[39],"myjournalcourier.com":[18],"myonlineradio.at":[53],"myonlineradio.de":[53],"myonlineradio.hu":[53],"myonlineradio.nl":[53],"myonlineradio.sk":[53],"myplainview.com":[18],"myradioendirect.fr":[53],"myradioenvivo.ar":[53],"myradioenvivo.mx":[53],"myradioonline.cl":[53],"myradioonline.es":[53],"myradioonline.it":[53],"myradioonline.pl":[53],"myradioonline.ro":[53],"mysanantonio.com":[18],"nbcolympics.com":[67],"ncadvertiser.com":[18],"net11.cc":[3],"neveitalia.it":[68],"newsgrow.club":[3],"newstak.in":[69],"newstimes.com":[18],"nhregister.com":[18],"nidbdcheck.com":[7],"nova.cz":[60],"now.gg":[70],"now.us":[70],"nowinypolnocne.pl":[27],"odleglosci.pl":[71],"ofre15.online":[17],"ofreok.online":[17],"oggi.it":[6],"oklivetv.com":[2],"olamovies.*":[72],"onion.upns.blog":[6],"ourmidland.com":[18],"pasflav.online":[7],"pentafaucet.com":[48],"pfionline.com":[2],"pik.bg":[73],"pistona.xyz":[19],"play.aetv.com":[66],"play.fyi.tv":[66],"play.history.com":[66],"play.mylifetime.com":[66],"play.nova.bg":[2],"play.virginmediatelevision.ie":[6,66],"playarena.cam":[17],"playeranimewatch.pl":[6],"pmvhaven.com":[74],"polsatboxgo.pl":[6],"polsatnews.pl":[6],"polsatsport.pl":[6],"poplinks.sbs":[75],"poszkole.pl":[6],"premiumhubs.com":[20],"primetechieforum.com":[76],"proboxtv.com":[6],"protvplus.ro":[60],"przegladpiaseczynski.pl":[27],"publicspeed5c.*":[21],"radenku.com":[2],"radiotczew.pl":[27],"raportwarszawski.pl":[27],"rbtv77.*":[21],"readallcomics.com":[2],"recordpatriot.com":[18],"redcdn.pl":[6],"redefine.pl":[6],"redketchup.io":[2,30],"regenzi.site":[17],"registercitizen.com":[18],"rendimentibtp.it":[77],"repubblica.it":[78,79],"reviewhub.vip":[17],"reviewpalace.net":[17],"rophim1.vip":[80],"rpmstream.live":[6],"rpmvid.com":[6],"rpmvip.com":[6],"safary.site":[17],"safelink.asia":[2],"sahid4u.com":[3],"satoshilabs.net":[48],"seattlepi.com":[18],"securecdn.shop":[6],"seekplays.com":[6],"sfchronicle.com":[18],"sfgate.com":[18],"shabory.site":[17],"shahieeid4u.net":[3],"shallal.site":[17],"sharedwebs.com":[38],"sheltonherald.com":[18],"shii4u.media":[3],"shrib.com":[81],"si.com":[37],"sign.codevn.net":[3],"simplebits.io":[48],"simpmusic.org":[58,2],"skill4ltu.eu":[82],"smallbusiness.chron.com":[18],"smartworld.it":[83],"snopes.com":[84],"somehowrockyng.*":[21],"sportbible.com":[41],"sportshub.to":[85],"stamfordadvocate.com":[18],"starcima.com":[86],"strangernervousql.*":[21],"streamcasthub.store":[6],"streamup.ws":[13],"strmup.*":[13],"strp2p.com":[6],"sugbaioug.com":[13],"suikora.com":[87],"superabbit33.*":[21],"superabbit77.*":[21],"superargo77.*":[21],"superbarca77.*":[21],"superdom77.*":[21],"superlee77.*":[21],"superleo77.*":[21],"superpsx.com":[88],"swipeto.pl":[89],"talksport.com":[90],"tech-guidance.com":[2],"techland.live":[17],"techplanet.cam":[17],"telegraf.rs":[91],"telegraf.tv":[91],"telewizjagorzow.pl":[27],"tempgmailer.com":[3],"the-sun.com":[78],"thecourseforum.com":[3],"theheraldreview.com":[18],"thehour.com":[18],"theintelligencer.com":[18],"themachinist.in":[2],"theridgefieldpress.com":[18],"thescottishsun.co.uk":[78],"thesun.co.uk":[78],"thesun.ie":[78],"thetelegraph.com":[18],"thothd.com":[92],"thothd.to":[92],"tickle.porn":[93],"timesunion.com":[18],"tioplayer.com":[19],"titans.com.au":[64],"tmailor.com":[61],"torupload.com":[94],"tradingref.com":[95],"tragtorr.in":[96],"trumbulltimes.com":[18],"tunein.com":[64],"tv3.lv":[33],"tvnoviny.sk":[60],"tvp.info":[89],"tvp.pl":[89],"tvpparlament.pl":[89],"tvswietokrzyska.pl":[27],"tvtropes.org":[97],"twojapogoda.pl":[6],"tyla.com":[41],"uaeboy.ae":[7],"ukradiolive.com":[53],"ultrastream.online":[6],"uncrn.org":[98],"unicorn.edu.eu.org":[99],"unicorn.gt.tc":[98],"unilad.com":[41],"uniladtech.com":[41],"uniquestream.net":[2],"upfilesgo.com":[28],"upns.live":[6],"upns.one":[6],"upns.online":[6],"upns.pro":[6],"upns.xyz":[6],"urlgd.com":[2],"v6embed.xyz":[19],"veev.to":[34],"vembed.net":[19],"vgembed.com":[19],"vgfplay.xyz":[19],"vh1.com":[66],"vid-guard.com":[19],"vidara.so":[13],"vidara.to":[13],"vidarae.live":[13],"vidavaca.cc":[13],"vidbox.*":[100],"vidbox.vc":[100],"vidchampions.com":[13],"viderea.site":[13],"vidlink.pro":[101],"vidmatrixa.com":[13],"vidwara.*":[13],"vidwara.cc":[13],"vidwara.fit":[13],"viefaucet.com":[102],"vindaz.shop":[13],"vix.com":[66],"vpnjantit.com":[3],"vvaassjjav.xyz":[13],"w1tv.xyz":[6],"walftech.com":[103],"watch.plex.tv":[6],"watchanimesub.net":[104],"watchtv24.com":[6],"wco.tv":[104],"wcoforever.tv":[104],"wcostream.com":[104],"wcostream.net":[104],"wcostream.org":[104],"webnovelpub.com":[56],"wec.im":[2],"wecima.click":[2],"weekand.com":[18],"wiltonbulletin.com":[18],"windowslite.net":[2],"work.chron.com":[18],"work.ink":[3],"woxreview.com":[2],"xanimu.com":[105],"xca.cymru":[13],"xkeezmovies.com":[2],"xranks.com":[106],"y2mate.is":[2],"yourconroenews.com":[18],"ytstv.me":[2],"ytstvmovies.*":[2],"zawszepomorze.pl":[27],"zeroupload.com":[107,3],"zeta-ai.io":[30]},"where":[],"except":{"southpark.cc.com":[64]}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["script","/googletagservices\\.com\\/tag\\/js\\/gpt\\.js|\\/ads\\/adsbygoogle|\\/ads\\/banner/"],["script","taboola.com"],["script","pagead2.googlesyndication.com"],["script","adsbygoogle"],["script","crossroadparalysisnutshell.com"],["script","/securepubads\\.g\\.doubleclick\\.net|ss\\.tuffoonaskant\\.com|qq\\.baggerspaces\\.com|5gvci\\.com/"],["script","imasdk.googleapis.com/js/sdkloader/ima3.js"],["script","/detectIncognito.min.js"],["link","cdntrf.com"],["script","/tag.min.js"],["script","/googletagmanager\\.com|pagead2\\.googlesyndication\\.com/"],["script","https://safelinku.com/admanager.js"],["img","pagead2.googlesyndication.com"],["script","googima.js"],["script","/pagead2\\.googlesyndication\\.com|realsrv\\.com|\\/async-ads\\.js/"],["script","stpd.cloud"],["script","pub.doubleverify.com"],["script","/profitsence\\.com|pagead2\\.googlesyndication\\.com|doubleclick\\.net|headerbidding\\.ai|greeter\\.me/"],["script","/\\/(hearst|script)\\.js/"],["script","/acacdn\\.com|oaphoace\\.net|thermometerinconceivablewild\\.com|heardaccumulatebeans\\.com/"],["script","/adserver"],["script","/pagead2\\.googlesyndication\\.com|google.*\\.js|\\/.*?\\/.*?ad.*?\\.js|\\.(shop|quest|autos)\\/.*?\\.(js|php|html)/"],["script","v.fwmrm.net/ad/"],["script","imasdk.googleapis.com/pal/sdkloader/pal.js"],["script","static.surfe.pro"],["script","c.amazon-adsystem.com/bao-csm/aps-comm/aps_csm.js"],["script","/adsbygoogle|doubleclick/"],["img","1x1_bait"],["script","/cleverwebserver\\.com|vaudona\\.com|adsboosters\\.xyz/"],["script","a.magsrv.com/video-slider.js"],["script","securepubads.g.doubleclick.net/tag/js/gpt.js"],["script","static.chartbeat.com"],["script","/adlightning\\.com|cloudfront\\.net\\/publishers\\/|pagead2\\.googlesyndication\\.com/"],["script","npttech.com"],["script","c.adsco.re"],["img","&adslot="],["script","/[a-z0-9]{6}[/][^/]*[0-9a-f]{16}[^/]*[.]js[?]ver=/"],["script","googleapis.com/js/sdkloader/ima3.js"],["script","/pagead2\\.googlesyndication.com|static\\.doubleclick\\.net/"],["script","a.magsrv.com"],["script","pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"],["script","adsafeprotected"],["script","/fuseplatform|imasdk/"],["script","prebid.revbid.net"],["script","/p\\.jwpcdn.com\\/.*\\/vast\\.js/"],["script","ads.nextday.media/prebid/"],["img","ads.helisimmer.com"],["script","adsboosters"],["script","/(googlesyndication|coinzillatag|cpx-research)\\.com/"],["script","ads.rubiconproject.com/ad/"],["script","/script_"],["script","/adsbygoogle.js"],["script","fastlane.rubiconproject.com"],["script","doubleclick.net"],["script","/cloudflareinsights\\.com\\/beacon\\.min\\.js|ccmiocw\\.com|doubleclick\\.net|tapioni\\.com|wpadmngr\\.com|wyhifdpatl\\.com|wbilvnmool\\.com|cloudfront\\.net\\/\\?|\\/scripts\\/popad\\.js/"],["script","/securepubads\\.g\\.doubleclick\\.net|chartbeat\\.com|googletagmanager\\.com/"],["img","px.moatads.com"],["script","/doubleclick|adsbygoogle/"],["img","google-analytics.com"],["script","integrate.linkvertise.com/serp-script.js"],["script","trackad.cz"],["script","googlesyndication"],["img","googlesyndication"],["script","s2.adform.net"],["script","imasdk.googleapis.com"],["script","googlesyndication.com/pagead/show_ads.js"],["script","imasdk.googleapis.com/js/sdkloader/ima3_dai.js"],["script","/sb\\.scorecardresearch\\.com|cdn-gl\\.imrworldwide\\.com\\/conf\\//"],["img","/assets/images/logo-gds-bianco.svg"],["script","scorecardresearch.com"],["script","/\\/prebid-load\\.js|fundingchoicesmessages\\.google\\.com/"],["script","cmp.inmobi.com"],["script","ashrafidoria.com"],["script","ima3.js"],["img","s3t3d2y8.afcdn.net/"],["script","cloudfront.net"],["img","doubleclick.net"],["script","evolutionadv.it"],["script","gpt.js"],["script","static.chartbeat.com/js/chartbeat_brightcove_plugin.js"],["script","/amazon-adsystem|facebook|taboola|googlesyndication|ads-twitter/"],["script","cdn.taboola.com"],["script","/hb\\.vntsm\\.com|pagead2\\.googlesyndication\\.com|amazon-adsystem\\.com/"],["script","/pagead2\\.googlesyndication\\.com|adsafeprotected\\.com|adsense\\/search\\/ads\\.js|cdn\\.iubenda\\.com\\/cs\\/iubenda_cs\\.js/"],["script","/adsbygoogle|doubleclick|googletagservices|bigcrunch/"],["script","pubads.g.doubleclick.net/pagead/js/adsbygoogle.js"],["script","/pagead2\\.googlesyndication.com/"],["script","abscloud.org"],["script","contextual.media.net/dmedianet.js"],["script","/hit\\.gemius\\.pl|imasdk\\.googleapis\\.com\\/js\\/sdkloader\\/ima3\\.js/"],["script","doubleclick"],["script","/imasdk\\.googleapis\\.com|\\/videojs-contrib-ads/"],["img","stats.php?event="],["iframe","/player/html.php?aid=pre_roll"],["img","googlesyndication.com"],["script","/googlesyndication\\.com|doubleclick\\.net|ads-twitter\\.com|facebook\\.net/"],["script","yandex.ru/ads/system/context.js"],["script","/googletagmanager|bigcrunch|googlesyndication|doubleclick|googletagservices/"],["script","pemsrv.com"],["script","a.pemsrv.com"],["script","bait"],["iframe","jump/next.php"],["script","coinzillatag.com"],["script","/pagead2.googlesyndication\\.com|al5sm\\.com/"],["script","pubadx-ad.js"],["script","magsrv.com"],["script","m2d.m2.ai"],["img","doubleclick"]];
const run = function preventElementSrcLoading(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function preventElementSrcLoading(source, tagName, match) {
    if (typeof Proxy === "undefined" || typeof Reflect === "undefined") {
      return;
    }
    var srcMockData = {
      script: "data:text/javascript;base64,KCk9Pnt9",
      img: "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==",
      iframe: "data:text/html;base64, PGRpdj48L2Rpdj4=",
      link: "data:text/plain;base64,"
    };
    var instance;
    if (tagName === "script") {
      instance = HTMLScriptElement;
    } else if (tagName === "img") {
      instance = HTMLImageElement;
    } else if (tagName === "iframe") {
      instance = HTMLIFrameElement;
    } else if (tagName === "link") {
      instance = HTMLLinkElement;
    } else {
      return;
    }
    var policy = getTrustedTypesApi(source);
    var SOURCE_PROPERTY_NAME = tagName === "link" ? "href" : "src";
    var ONERROR_PROPERTY_NAME = "onerror";
    var searchRegexp = toRegExp(match);
    var setMatchedAttribute = function setMatchedAttribute(elem) {
      return elem.setAttribute(source.name, "matched");
    };
    var setAttributeWrapper = function setAttributeWrapper(target, thisArg, args) {
      if (!args[0] || !args[1]) {
        return Reflect.apply(target, thisArg, args);
      }
      var nodeName = thisArg.nodeName.toLowerCase();
      var attrName = args[0].toLowerCase();
      var attrValue = args[1];
      var isMatched = attrName === SOURCE_PROPERTY_NAME && tagName.toLowerCase() === nodeName && srcMockData[nodeName] && searchRegexp.test(attrValue);
      if (!isMatched) {
        return Reflect.apply(target, thisArg, args);
      }
      hit(source);
      setMatchedAttribute(thisArg);
      return Reflect.apply(target, thisArg, [ attrName, srcMockData[nodeName] ]);
    };
    var setAttributeHandler = {
      apply: setAttributeWrapper
    };
    instance.prototype.setAttribute = new Proxy(Element.prototype.setAttribute, setAttributeHandler);
    var origSrcDescriptor = safeGetDescriptor(instance.prototype, SOURCE_PROPERTY_NAME);
    if (!origSrcDescriptor) {
      return;
    }
    Object.defineProperty(instance.prototype, SOURCE_PROPERTY_NAME, {
      enumerable: true,
      configurable: true,
      get() {
        return origSrcDescriptor.get.call(this);
      },
      set(urlValue) {
        var nodeName = this.nodeName.toLowerCase();
        var isMatched = tagName.toLowerCase() === nodeName && srcMockData[nodeName] && searchRegexp.test(urlValue);
        if (!isMatched) {
          origSrcDescriptor.set.call(this, urlValue);
          return true;
        }
        var mockData = srcMockData[nodeName];
        if (typeof TrustedScriptURL !== "undefined" && policy !== null && policy !== void 0 && policy.isSupported && urlValue instanceof TrustedScriptURL) {
          mockData = policy.createScriptURL(mockData);
        }
        setMatchedAttribute(this);
        origSrcDescriptor.set.call(this, mockData);
        hit(source);
      }
    });
    var origOnerrorDescriptor = safeGetDescriptor(HTMLElement.prototype, ONERROR_PROPERTY_NAME);
    if (!origOnerrorDescriptor) {
      return;
    }
    Object.defineProperty(HTMLElement.prototype, ONERROR_PROPERTY_NAME, {
      enumerable: true,
      configurable: true,
      get() {
        return origOnerrorDescriptor.get.call(this);
      },
      set(cb) {
        var isMatched = this.getAttribute(source.name) === "matched";
        if (!isMatched) {
          origOnerrorDescriptor.set.call(this, cb);
          return true;
        }
        origOnerrorDescriptor.set.call(this, noopFunc);
        return true;
      }
    });
    var addEventListenerWrapper = function addEventListenerWrapper(target, thisArg, args) {
      if (!args[0] || !args[1] || !thisArg) {
        return Reflect.apply(target, thisArg, args);
      }
      var eventName = args[0];
      var isMatched = typeof thisArg.getAttribute === "function" && thisArg.getAttribute(source.name) === "matched" && eventName === "error";
      if (isMatched) {
        return Reflect.apply(target, thisArg, [ eventName, noopFunc ]);
      }
      return Reflect.apply(target, thisArg, args);
    };
    var addEventListenerHandler = {
      apply: addEventListenerWrapper
    };
    EventTarget.prototype.addEventListener = new Proxy(EventTarget.prototype.addEventListener, addEventListenerHandler);
    var preventInlineOnerror = function preventInlineOnerror(tagName, src) {
      window.addEventListener("error", (function(event) {
        if (!event.target || !event.target.nodeName || event.target.nodeName.toLowerCase() !== tagName || !event.target.src || !src.test(event.target.src)) {
          return;
        }
        hit(source);
        if (typeof event.target.onload === "function") {
          event.target.onerror = event.target.onload;
          return;
        }
        event.target.onerror = noopFunc;
      }), true);
    };
    preventInlineOnerror(tagName, searchRegexp);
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
  function safeGetDescriptor(r, e) {
    var t = Object.getOwnPropertyDescriptor(r, e);
    return t && t.configurable ? t : null;
  }
  function noopFunc() {}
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
    preventElementSrcLoading.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "prevent-element-src-loading", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
