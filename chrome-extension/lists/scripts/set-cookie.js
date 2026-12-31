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
const numbers = pickRules({"hosts":{"101cookbooks.com":[0],"247wallst.com":[0],"2ip.io":[1],"2ip.ru":[1],"365daysofbakingandmore.com":[0],"40plusstyle.com":[0],"411mania.com":[0],"4runner6g.com":[0],"9anime.*":[2,3],"acedarspoon.com":[0],"acouplecooks.com":[0],"activewild.com":[0],"addapinch.com":[0],"afarmgirlsdabbles.com":[0],"aftonbladet.se":[4],"againstallgrain.com":[0],"aheadofthyme.com":[0],"alattefood.com":[0],"all-nationz.com":[0],"alldayidreamaboutfood.com":[0],"allkpop.com":[0],"allwaysdelicious.com":[0],"almanac.com":[0],"amandascookin.com":[0],"ambitiouskitchen.com":[0],"amybakesbread.com":[0],"andrewzimmern.com":[0],"androidheadlines.com":[0],"anikai.to":[5],"animevietsub.*":[6],"anitalianinmykitchen.com":[0],"anoregoncottage.com":[0],"appunwrapper.com":[0],"aprettylifeinthesuburbs.com":[0],"apteka.ru":[7],"archerytalk.com":[0],"arkadium.com":[8],"asweetpeachef.com":[0],"athlonsports.com":[0],"averiecooks.com":[0],"aviasales.ru":[9],"awfulannouncing.com":[0],"babez.live":[10],"babyledfeeding.com":[0],"backforseconds.com":[0],"bakedbree.com":[0],"bakedbyrachel.com":[0],"bakerbynature.com":[0],"bakerita.com":[0],"ballexclusives.com":[0],"barbarabakes.com":[0],"beatthebudget.com":[0],"bestfriendsforfrosting.com":[0],"bflix.to":[11],"biancazapatka.com":[0],"biddytarot.com":[0],"blesserhouse.com":[0],"bluearchive.gg":[0],"breaddad.com":[0],"brighteyedbaker.com":[0],"bromabakery.com":[0],"broncosportforum.com":[0],"budgetbytes.com":[0],"bunkrr.su":[12],"butterbeready.com":[0],"butternutbakeryblog.com":[0],"bydeannyd.com":[0],"bz-berlin.de":[13],"cafedelites.com":[0],"cakebycourtney.com":[0],"canoe.com":[0],"canonrumors.com":[0],"cardiagn.com":[14,15,16],"cheerfulcook.com":[0],"chefsavvy.com":[0],"chelseasmessyapron.com":[0],"cherryonmysundae.com":[0],"chocolatecoveredkatie.com":[0],"chumplady.com":[0],"chunkbase.com":[0],"cleananddelicious.com":[0],"closetcooking.com":[0],"cmsdetect.com":[17,18,19,20,21,22],"concertarchives.org":[0],"connoisseurusveg.com":[0],"cookedandloved.com":[0],"cookieandkate.com":[0],"cookierun.gg":[0],"cookiesandcups.com":[0],"cookincanuck.com":[0],"cookingclassy.com":[0],"cooktoria.com":[0],"coolrom.com.au":[23],"corral.net":[0],"courtneyssweets.com":[0],"cravingsofalunatic.com":[0],"crayonsandcravings.com":[0],"creative-culinary.com":[0],"crockpotladies.com":[0],"cruisehive.com":[0],"crunchycreamysweet.com":[0],"currytrail.in":[0],"cybertruckownersclub.com":[0],"czn.gg":[0],"dailydishrecipes.com":[0],"damndelicious.net":[0],"davesgarden.com":[0],"dcworldscollide.gg":[0],"dek-d.com":[24],"deltiasgaming.com":[0],"dessertnowdinnerlater.com":[0],"dessertswithbenefits.com":[0],"destiny2zone.com":[0],"detoxinista.com":[0],"diablo4.gg":[0],"diethood.com":[0],"digimonzone.com":[0],"dinneratthezoo.com":[0],"dinnerthendessert.com":[0],"disneytouristblog.com":[0],"dotgg.gg":[0],"draftsim.com":[0],"dragonball.gg":[0],"driving.ca":[0],"e46fanatics.com":[0],"easycheesyvegetarian.com":[0],"eatingonadime.com":[0],"economictimes.indiatimes.com":[25],"edmontonsun.com":[0],"electricteeth.com":[0],"elliott.org":[0],"emilybites.com":[0],"endfield.gg":[0],"entertainingwithbeth.com":[0],"epicgardening.com":[0],"eporner.com":[26],"esportstales.com":[0],"expedition33.gg":[0],"eztv.re":[27],"f150gen14.com":[0],"fabtcg.gg":[0],"fapmeifyoucan.net":[28],"farmersalmanac.com":[0],"fashionbeans.com":[0],"favfamilyrecipes.com":[0],"fearlessdining.com":[0],"feastingathome.com":[0],"fedandfit.com":[0],"feedmephoebe.com":[0],"feelgoodfoodie.net":[0],"filmweb.pl":[29],"fleshed.com":[30],"fooddoodles.com":[0],"foodfaithfitness.com":[0],"foodiecrush.com":[0],"forkknifeswoon.com":[0],"foxeslovelemons.com":[0],"framedcooks.com":[0],"freepik.com":[31],"freshbeanbakery.com":[0],"fromvalerieskitchen.com":[0],"frugalvillage.com":[0],"fufuskitchen.com":[0],"fxstreet.com":[32],"gadgetreview.com":[0],"gamcore.com":[33],"gardenbetty.com":[0],"garminrumors.com":[0],"gaystream.click":[34],"gaystream.pw":[34],"gcaptain.com":[0],"gearpatrol.com":[0],"gimmesomeoven.com":[0],"giverecipe.com":[0],"glutenfreeonashoestring.com":[0],"glutenfreepalate.com":[0],"go.shareus.in":[35],"godairyfree.org":[0],"godstoryinfo.com":[16],"greatergood.com":[0],"greensnchocolate.com":[0],"grownandflown.com":[0],"guidingtech.com":[0],"gundamcard.gg":[0],"halfbakedharvest.com":[0],"handletheheat.com":[0],"hanime.tv":[36,37],"hannahmageerd.com":[0],"healthy-delicious.com":[0],"healthyfitnessmeals.com":[0],"healthygreenkitchen.com":[0],"healthylittlefoodies.com":[0],"healthynibblesandbits.com":[0],"healthyrecipesblogs.com":[0],"hearthookhome.com":[0],"hentai.tv":[38],"heynutritionlady.com":[0],"holyart.it":[39],"honkai.gg":[0],"hoosierhomemade.com":[0],"hot-thai-kitchen.com":[0],"howsweeteats.com":[0],"hqporner.com":[40],"hummingbirdhigh.com":[0],"hummusapien.com":[0],"hungryenoughtoeatsix.com":[0],"hungrypaprikas.com":[0],"iambaker.net":[0],"iamhomesteader.com":[0],"ibreatheimhungry.com":[0],"iceporn.com":[41],"idownloadblog.com":[0],"ifish.net":[0],"imagebam.com":[42,43],"inkatrinaskitchen.com":[0],"insider-gaming.com":[0],"insidethemagic.net":[0],"inspiralized.com":[0],"iphoneincanada.ca":[0],"irishradiolive.com":[44],"itechguides.com":[0],"jaroflemons.com":[0],"javfilms.com":[45],"jeepforum.com":[0],"joyfoodsunshine.com":[0],"joyousapron.com":[0],"joyusgarden.com":[0],"juliasalbum.com":[0],"julieblanner.com":[0],"juliescafebakery.com":[0],"justagirlandherblog.com":[0],"justataste.com":[0],"justonecookbook.com":[0],"justsotasty.com":[0],"kaaltv.com":[0],"kdnuggets.com":[0],"kingshotcalculator.com":[0],"kirbiecravings.com":[0],"kitchendivas.com":[0],"kitchennostalgia.com":[0],"kitchentreaty.com":[0],"kob.com":[0],"kstp.com":[0],"ladysavings.com":[0],"laurafuentes.com":[0],"laurenfromscratch.com":[0],"laurenslatest.com":[0],"laweducationinfo.com":[16],"lazycatkitchen.com":[0],"leafyplace.com":[0],"leagueofgraphs.com":[0],"letthemeatgfcake.com":[0],"lexiscleankitchen.com":[0],"lfpress.com":[0],"lifeasastrawberry.com":[0],"lifestyleofafoodie.com":[0],"liliputing.com":[0],"littlespicejar.com":[0],"littlespoonfarm.com":[0],"littlesunnykitchen.com":[0],"littlesweetbaker.com":[0],"livingwellmom.com":[0],"lorcana.gg":[0],"lostsword.gg":[0],"louisianacookin.com":[0],"love4u.net":[46],"loveandlemons.com":[0],"maangchi.com":[0],"machinelearningmastery.com":[0],"macobserver.com":[0],"makingthymeforhealth.com":[0],"mamagourmand.com":[0],"mamainastitch.com":[0],"mangafire.to":[47],"marcellinaincucina.com":[0],"marvel.church":[0],"marvelrivals.gg":[0],"marvelsnapzone.com":[0],"mavericktruckclub.com":[0],"mealprepmanual.com":[0],"meaningfuleats.com":[0],"mediaite.com":[48],"medievalists.net":[0],"melskitchencafe.com":[0],"mexicanfoodjournal.com":[0],"mexicoinmykitchen.com":[0],"micechat.com":[0],"ministryofcurry.com":[0],"mmo-champion.com":[0],"moco.gg":[0],"mocoshow.com":[0],"modernhoney.com":[0],"momontimeout.com":[0],"momsdish.com":[0],"momswithcrockpots.com":[0],"mountainmamacooks.com":[0],"mp1st.com":[0],"mtgdecks.net":[0],"mtgsalvation.com":[0],"muybuenoblog.com":[0],"mybakingaddiction.com":[0],"myballard.com":[0],"mycolombianrecipes.com":[0],"myflixer.is":[47],"myflixerz.nl":[47],"myfxbook.com":[49],"mygluten-freekitchen.com":[0],"mykoreankitchen.com":[0],"mynaturalfamily.com":[0],"myonlineradio.at":[44],"myonlineradio.de":[44],"myonlineradio.hu":[44],"myonlineradio.nl":[44],"myonlineradio.sk":[44],"myquietkitchen.com":[0],"myradioendirect.fr":[44],"myradioenvivo.ar":[44],"myradioenvivo.mx":[44],"myradioonline.cl":[44],"myradioonline.es":[44],"myradioonline.it":[44],"myradioonline.pl":[44],"myradioonline.ro":[44],"natashaskitchen.com":[0],"naturallieplantbased.com":[0],"neighborfoodblog.com":[0],"neverness.gg":[0],"nicomanga.com":[46],"nihonkuni.com":[46],"nikke.gg":[0],"nomnompaleo.com":[0],"nosidebar.com":[0],"notateslaapp.com":[0],"nourishedbynic.com":[0],"nursefern.com":[0],"nutmegnanny.com":[0],"o2tvseries.com":[50],"ohsheglows.com":[0],"ohsweetbasil.com":[0],"oilprice.com":[0],"olgasflavorfactory.com":[0],"onceuponachef.com":[0],"onepiece.gg":[0],"onionringsandthings.com":[0],"ontariofarmer.com":[0],"ootrandomizer.com":[0],"orchidbliss.com":[0],"osxdaily.com":[0],"ourbestbites.com":[0],"overclock.net":[0],"padresmission.com":[0],"paleomg.com":[0],"panlasangpinoy.com":[0],"pantrymama.com":[0],"parade.com":[0],"pcguide.com":[0],"pickyeaterblog.com":[0],"pinchofyum.com":[0],"pipandebby.com":[0],"platingsandpairings.com":[0],"playingmtg.com":[0],"pokemontcgzone.com":[0],"premeditatedleftovers.com":[0],"preppykitchen.com":[0],"pressurecookingtoday.com":[0],"prettysimplesweet.com":[0],"preventionrd.com":[0],"pricearchive.org":[51],"productivityspot.com":[0],"prydwen.gg":[0],"ptcgpocket.gg":[0],"r18.best":[52],"rachaelsgoodeats.com":[0],"rachelcooks.com":[0],"rachlmansfield.com":[0],"rainbowplantlife.com":[0],"ratracerebellion.com":[0],"rawinu.com":[46],"rdr2.org":[0],"realmenrealstyle.com":[0],"recipetineats.com":[0],"redcurrantbakery.com":[0],"redhousespice.com":[0],"riftbound.gg":[0],"riftdecks.com":[0],"rogerebert.com":[0],"rp.pl":[53],"rsgames.xyz":[16],"runnersblueprint.com":[0],"runningtothekitchen.com":[0],"runtothefinish.com":[0],"russianmachineneverbreaks.com":[0],"sallysbakingaddiction.com":[0],"saltandbaker.com":[0],"sarahsvegankitchen.com":[0],"savvygardening.com":[0],"scam-detector.com":[0],"scientificallysweet.com":[0],"sdamgia.ru":[54],"seasonedskilletblog.com":[0],"seededatthetable.com":[0],"seznam.cz":[55],"shadowverse.gg":[0],"shopthemedetector.com":[19,56,57,17,58],"shorterall.com":[59],"shugarysweets.com":[0],"simpcity.cr":[60],"simple-nourished-living.com":[0],"simply-delicious-food.com":[0],"simplyquinoa.com":[0],"simplywhisked.com":[0],"skinnytaste.com":[0],"sleazyneasy.com":[61],"snowbreak.gg":[0],"softonic.com":[62],"softslot.com":[63],"solveyourtech.com":[0],"southernplate.com":[0],"spankbang.com":[64],"spankbang.mov":[64],"spankbang.party":[64],"spatuladesserts.com":[0],"spendwithpennies.com":[0],"spiceupthecurry.com":[0],"spicysouthernkitchen.com":[0],"sporked.com":[0],"stardb.gg":[0],"starwarsunlimited.gg":[0],"stephiecooks.com":[0],"stitchbyfay.com":[0],"studyfinds.com":[0],"studyfinds.org":[0],"stylegirlfriend.com":[0],"sugarfreelondoner.com":[0],"sundaysuppermovement.com":[0],"sweetandsavorymeals.com":[0],"swtorista.com":[0],"tablefortwoblog.com":[0],"tacoma4g.com":[0],"tasteandtellblog.com":[0],"tastesbetterfromscratch.com":[0],"techjunkie.com":[0],"techwiser.com":[0],"texanerin.com":[0],"the-girl-who-ate-everything.com":[0],"the5krunner.com":[0],"thebakermama.com":[0],"thebazaarzone.com":[0],"thebestcakerecipes.com":[0],"thebestideasforkids.com":[0],"thebigmansworld.com":[0],"theblondcook.com":[0],"thecafesucrefarine.com":[0],"theconsciousplantkitchen.com":[0],"thecookinchicks.com":[0],"thecookingfoodie.com":[0],"theeburgerdude.com":[0],"theendlessmeal.com":[0],"thefitchen.com":[0],"thefoodieaffair.com":[0],"theforkedspoon.com":[0],"thefpsreview.com":[0],"thegirlinspired.com":[0],"theimpulsivebuy.com":[0],"thekitchenmagpie.com":[0],"thekoreanvegan.com":[0],"thelemonbowl.com":[0],"themediterraneandish.com":[0],"theperfectloaf.com":[0],"therecipecritic.com":[0],"thescranline.com":[0],"thestayathomechef.com":[0],"thewanderlustkitchen.com":[0],"thewoksoflife.com":[0],"thistlewoodfarms.com":[0],"thisvivaciouslife.com":[0],"thriftyfrugalmom.com":[0],"thurrott.com":[0],"tidefans.com":[0],"tidymom.net":[0],"tnaflix.com":[65],"torontosun.com":[0],"torrent-soft.pro":[63],"toyhabits.com":[0],"traveler.gg":[0],"tv1.nontondrama.click":[66],"tv3.lv":[0],"twinsdaily.com":[0],"twopeasandtheirpod.com":[0],"ukradiolive.com":[44],"ultrabookreview.com":[0],"umamigirl.com":[0],"umamusume.gg":[0],"unefemme.net":[0],"urbanfarmandkitchen.com":[0],"urbanmilwaukee.com":[67],"vancouversun.com":[0],"veganricha.com":[0],"vegrecipesofindia.com":[0],"vichitrainfo.com":[16],"vidsvidsvids.com":[68],"vincenzosplate.com":[0],"visualcapitalist.com":[0],"wdio.com":[0],"wearychef.com":[0],"wellplated.com":[0],"weloma.*":[46],"wenthere8this.com":[0],"whatgreatgrandmaate.com":[0],"whatjewwannaeat.com":[0],"whattocooktoday.com":[0],"whipperberry.com":[0],"whiteonricecouple.com":[0],"wholesomeyum.com":[0],"wnyt.com":[0],"wutheringwaves.gg":[0],"xhamster.com":[69,70],"xnxx.fit":[71],"xporno.xxx":[68],"xxxx.se":[68],"yourcupofcake.com":[0],"yourhomebasedmom.com":[0],"yuvutu.com":[72],"zenless.gg":[0],"zhangcatherine.com":[0]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["__adblocker","false"],["anonymizer_ads","true"],["direct_ads_","1"],["direct_ads","1"],["abMegaAd","1"],["__p_mov","1"],["popupOpened","true"],["mayBeInteresting","1"],["ark_adfree","true"],["uncheck_hotel_cookie","true"],["enter","true"],["pads","1"],["zone-cap-taco-loves-ads","1"],["_cpauthhint","1"],["__eoi","1"],["__gpi","1"],["__gads","1"],["ASG","1"],["bioep_shown","true"],["shopify","1"],["second","1"],["third","1"],["fourth","1"],["modal_cookie","yes"],["ad_theme_collapsed_tcas-article","1"],["et_interstitial_active","true"],["ADBp","yes"],["hide_vpn","1"],["fameifyoucandisclamer","1"],["ws_ad","1"],["instc_rec","true"],["sponsor-popup","1"],["PopupAd_roadblocks","1"],["popout2","1"],["popcashpu","1"],["ad_opened","true"],["in_d0","1"],["in_d4","1"],["inter","1"],["adv_popup_modal_shown","1"],["BetterJsPop_pop_0","1"],["adv_show","10"],["__bamrxm1_p","1"],["_pre_js","1"],["stpdsck","1"],["popupcookie","1"],["unlock_chapter_guest","1"],["__pf","1"],["am-sub","1"],["lastVisitDate","1"],["downloadbypass","1"],["aalset","1"],["_popprepop","1"],["commercialBreakDailyCounter","99","/","rp.pl"],["aabtesting","1"],["__nttd","1"],["tiktok","1"],["wix","1"],["fiverr","1"],["_popfired","1"],["zone-cap-papi-hates-blocks","1"],["customscript0","1"],["softonic-r2d2-view-state","1"],["sm-view","1"],["pg_interstitial_v5","1"],["popunder_stop","1"],["lk21-player-dona","1"],["takeover-ad","1"],["pu_count","1"],["x_preroll_shown","1"],["x_preroll","2"],["current_click","1"],["__trx1_p","1"]];
const run = function setCookie(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function setCookie(source, name, value) {
    var path = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "/";
    var domain = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : "";
    var validValue = getLimitedValue(value);
    if (validValue === null) {
      logMessage(source, `Invalid cookie value: '${value}'`);
      return;
    }
    if (!isValidCookiePath(path)) {
      logMessage(source, `Invalid cookie path: '${path}'`);
      return;
    }
    if (!document.location.origin.includes(domain)) {
      logMessage(source, `Cookie domain not matched by origin: '${domain}'`);
      return;
    }
    var cookieToSet = serializeCookie(name, validValue, path, domain, false);
    if (!cookieToSet) {
      logMessage(source, "Invalid cookie name or value");
      return;
    }
    hit(source);
    document.cookie = cookieToSet;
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
  function getLimitedValue(e, n) {
    var r = new Set([ "accept", "accepted", "agree", "all", "allow", "allowed", "approved", "checked", "closed", "decline", "declined", "denied", "deny", "disable", "disabled", "disagree", "disallow", "disapproved", "dismiss", "dismissed", "done", "enable", "enabled", "essential", "f", "false", "forbidden", "forever", "functional", "given", "granted", "hidden", "hide", "mandatory", "n", "necessary", "next", "no", "none", "nonessential", "notaccepted", "off", "ok", "on", "reject", "rejected", "required", "set", "t", "true", "unchecked", "unset", "y", "yes" ]);
    if ("string" != typeof e) return null;
    if ("emptyArr" === e) return "[]";
    if ("emptyObj" === e) return "{}";
    if ("$remove$" === e) return null;
    var d = /^"(.+)"$/.exec(e), a = d ? d[1] : e, i = a.toLowerCase();
    if (r.has(i)) return e;
    if (/^-?\d+$/.test(a)) {
      var s = parseInt(a, 10);
      if (s >= -32767 && s <= 32767) return e;
    }
    return null;
  }
  function serializeCookie(e, o, i) {
    var n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "", t = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
    if (!t && `${o}`.includes(";") || e.includes(";")) return null;
    var r = `${e}=${t ? encodeURIComponent(o) : o}`;
    if (e.startsWith("__Host-")) return r += "; path=/; secure", n && console.debug(`Domain value: "${n}" has been ignored, because is not allowed for __Host- prefixed cookies`), 
    r;
    var s = getCookiePath(i);
    return s && (r += `; ${s}`), e.startsWith("__Secure-") && (r += "; secure"), n && (r += `; domain=${n}`), 
    r;
  }
  function isValidCookiePath(n) {
    return "/" === n || "none" === n;
  }
  function getCookiePath(t) {
    return "/" === t ? "path=/" : "";
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    setCookie.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "set-cookie", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
