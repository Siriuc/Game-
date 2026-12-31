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
const numbers = pickRules({"hosts":{"101cookbooks.com":[0],"1cloudfile.com":[1],"1movierulzhd.*":[1],"247wallst.com":[0],"365daysofbakingandmore.com":[0],"40plusstyle.com":[0],"411mania.com":[0],"4runner6g.com":[0],"9animes.ru":[1],"aawweb.beauty":[2],"acedarspoon.com":[0],"acouplecooks.com":[0],"activewild.com":[0],"addapinch.com":[0],"afarmgirlsdabbles.com":[0],"againstallgrain.com":[0],"aheadofthyme.com":[0],"aii.sh":[3],"alattefood.com":[0],"all-nationz.com":[0],"alldayidreamaboutfood.com":[0],"allkpop.com":[0],"allwaysdelicious.com":[0],"almanac.com":[0],"amandascookin.com":[0],"ambitiouskitchen.com":[0],"amybakesbread.com":[0],"andrewzimmern.com":[0],"androidheadlines.com":[0],"anidubonline.com":[4],"animefever.cc":[1],"animefreak.*":[5],"animehub.ac":[1],"anitalianinmykitchen.com":[0],"anoregoncottage.com":[0],"api-video.khl.ru":[6],"app.neilpatel.com":[7],"appunwrapper.com":[0],"aprettylifeinthesuburbs.com":[0],"archerytalk.com":[0],"asiaon.top":[8],"asweetpeachef.com":[0],"athlonsports.com":[0],"atravan.net":[9],"averiecooks.com":[0],"avpgalaxy.net":[10],"awfulannouncing.com":[0],"babyledfeeding.com":[0],"backforseconds.com":[0],"bagi.co.in":[1],"bakedbree.com":[0],"bakedbyrachel.com":[0],"bakerbynature.com":[0],"bakerita.com":[0],"ballexclusives.com":[0],"barbarabakes.com":[0],"beatthebudget.com":[0],"bestfriendsforfrosting.com":[0],"biancazapatka.com":[0],"biddytarot.com":[0],"blesserhouse.com":[0],"bluearchive.gg":[0],"bowfile.com":[1],"breaddad.com":[0],"brighteyedbaker.com":[0],"bromabakery.com":[0],"broncosportforum.com":[0],"budgetbytes.com":[0],"business3.tradeshowrating.com":[11],"butterbeready.com":[0],"butternutbakeryblog.com":[0],"bydeannyd.com":[0],"cafedelites.com":[0],"cakebycourtney.com":[0],"cambb.xxx":[1],"canoe.com":[0],"canonrumors.com":[0],"channel4.com":[12],"cheerfulcook.com":[0],"chefsavvy.com":[0],"chelseasmessyapron.com":[0],"cherryonmysundae.com":[0],"chili.com":[13],"chocolatecoveredkatie.com":[0],"chumplady.com":[0],"chunkbase.com":[0],"citytv.com":[14],"claimcoin.in":[15],"cleananddelicious.com":[0],"closetcooking.com":[0],"cnn.com":[16],"colourxh.site":[2],"concertarchives.org":[0],"condorsoft.co":[17],"connoisseurusveg.com":[0],"cookedandloved.com":[0],"cookieandkate.com":[0],"cookierun.gg":[0],"cookiesandcups.com":[0],"cookincanuck.com":[0],"cookingclassy.com":[0],"cooktoria.com":[0],"corral.net":[0],"couponscorpion.com":[1],"courtneyssweets.com":[0],"cravingsofalunatic.com":[0],"crayonsandcravings.com":[0],"creative-culinary.com":[0],"crockpotladies.com":[0],"cruisehive.com":[0],"crunchycreamysweet.com":[0],"currytrail.in":[0],"cybertruckownersclub.com":[0],"czn.gg":[0],"dailydishrecipes.com":[0],"dailyrevs.com":[9],"damndelicious.net":[0],"darkhub-v4.maxt.church":[18],"datashare.spravazeleznic.cz":[19],"davesgarden.com":[0],"dcworldscollide.gg":[0],"deltiasgaming.com":[0],"dessertnowdinnerlater.com":[0],"dessertswithbenefits.com":[0],"destiny2zone.com":[0],"detoxinista.com":[0],"diablo4.gg":[0],"diethood.com":[0],"digimonzone.com":[0],"digiztechno.com":[9],"dinneratthezoo.com":[0],"dinnerthendessert.com":[0],"discoveryplus.com":[16],"disneytouristblog.com":[0],"djxmaza.in":[20],"dlpanda.com":[1],"dotgg.gg":[0],"draftsim.com":[0],"dragonball.gg":[0],"driving.ca":[0],"e46fanatics.com":[0],"easycheesyvegetarian.com":[0],"eatingonadime.com":[0],"edmontonsun.com":[0],"electricteeth.com":[0],"elevensports.pl":[21],"elliott.org":[0],"emilybites.com":[0],"endfield.gg":[0],"entertainingwithbeth.com":[0],"epicgardening.com":[0],"esportstales.com":[0],"ewrc.cz":[1],"expedition33.gg":[0],"f150gen14.com":[0],"fabtcg.gg":[0],"farmersalmanac.com":[0],"fashionbeans.com":[0],"favfamilyrecipes.com":[0],"fearlessdining.com":[0],"feastingathome.com":[0],"fedandfit.com":[0],"feedmephoebe.com":[0],"feelgoodfoodie.net":[0],"filydot.fun":[1],"fishki.net":[22],"fitnessplanss.com":[23],"flcity.site":[1],"fooddoodles.com":[0],"foodfaithfitness.com":[0],"foodiecrush.com":[0],"foodtechnos.in":[1],"fordownloader.com":[1],"forkknifeswoon.com":[0],"foxeslovelemons.com":[0],"framedcooks.com":[0],"freemagazines.top":[1],"freshbeanbakery.com":[0],"fromvalerieskitchen.com":[0],"frugalvillage.com":[0],"ftuapps.dev":[1],"fufuskitchen.com":[0],"fullxh.com":[2],"fxmag.pl":[1],"gadgetreview.com":[0],"galleryxh.site":[2],"gamesmain.xyz":[1],"gardenbetty.com":[0],"garminrumors.com":[0],"gcaptain.com":[0],"gearpatrol.com":[0],"geekweek.pl":[21],"gimmesomeoven.com":[0],"giverecipe.com":[0],"glutenfreeonashoestring.com":[0],"glutenfreepalate.com":[0],"godairyfree.org":[0],"greatergood.com":[0],"greensnchocolate.com":[0],"grownandflown.com":[0],"guidingtech.com":[0],"gundamcard.gg":[0],"h-game18.xyz":[1],"hacksnation.com":[1],"halfbakedharvest.com":[0],"handletheheat.com":[0],"hannahmageerd.com":[0],"hbomax.com":[16],"healthy-delicious.com":[0],"healthyfitnessmeals.com":[0],"healthygreenkitchen.com":[0],"healthylittlefoodies.com":[0],"healthynibblesandbits.com":[0],"healthyrecipesblogs.com":[0],"hearthookhome.com":[0],"hecker.likesyou.org":[1],"heynutritionlady.com":[0],"honkai.gg":[0],"hoosierhomemade.com":[0],"hot-thai-kitchen.com":[0],"howsweeteats.com":[0],"hummingbirdhigh.com":[0],"hummusapien.com":[0],"hungryenoughtoeatsix.com":[0],"hungrypaprikas.com":[0],"iambaker.net":[0],"iamhomesteader.com":[0],"ibreatheimhungry.com":[0],"idownloadblog.com":[0],"ifish.net":[0],"iir.la":[24],"inkatrinaskitchen.com":[0],"insider-gaming.com":[0],"insidethemagic.net":[0],"inspiralized.com":[0],"interxh.site":[2],"iphoneincanada.ca":[0],"it-actual.ru":[1],"itechguides.com":[0],"jaroflemons.com":[0],"jeepforum.com":[0],"joyfoodsunshine.com":[0],"joyousapron.com":[0],"joyusgarden.com":[0],"juliasalbum.com":[0],"julieblanner.com":[0],"juliescafebakery.com":[0],"justagirlandherblog.com":[0],"justataste.com":[0],"justonecookbook.com":[0],"justsotasty.com":[0],"kaaltv.com":[0],"kalileaks.com":[1],"karanpc.com":[25],"kdnuggets.com":[0],"kingshotcalculator.com":[0],"kirbiecravings.com":[0],"kissanime.co":[1],"kissanime.com.ru":[1],"kissanime.is":[1],"kissanime.sx":[1],"kitchendivas.com":[0],"kitchennostalgia.com":[0],"kitchentreaty.com":[0],"kob.com":[0],"koramaup.com":[1],"kstp.com":[0],"ladysavings.com":[0],"laurafuentes.com":[0],"laurenfromscratch.com":[0],"laurenslatest.com":[0],"lazycatkitchen.com":[0],"leafyplace.com":[0],"learnweb.top":[26],"letthemeatgfcake.com":[0],"lexiscleankitchen.com":[0],"lfpress.com":[0],"lifeasastrawberry.com":[0],"lifestyleofafoodie.com":[0],"liliputing.com":[0],"littlespicejar.com":[0],"littlespoonfarm.com":[0],"littlesunnykitchen.com":[0],"littlesweetbaker.com":[0],"livingwellmom.com":[0],"lnbz.la":[24],"lokerwfh.net":[1],"lorcana.gg":[0],"lostsword.gg":[0],"louisianacookin.com":[0],"loveandlemons.com":[0],"maangchi.com":[0],"machinelearningmastery.com":[0],"macobserver.com":[0],"magesy.blog":[1],"magicgameworld.com":[25],"makingthymeforhealth.com":[0],"mamagourmand.com":[0],"mamainastitch.com":[0],"marcellinaincucina.com":[0],"marvel.church":[0],"marvelrivals.gg":[0],"marvelsnapzone.com":[0],"mavericktruckclub.com":[0],"mealprepmanual.com":[0],"meaningfuleats.com":[0],"medievalists.net":[0],"megaxh.com":[2],"melskitchencafe.com":[0],"mexicanfoodjournal.com":[0],"mexicoinmykitchen.com":[0],"micechat.com":[0],"ministryofcurry.com":[0],"missavtv.com":[1],"mmo-champion.com":[0],"moco.gg":[0],"mocoshow.com":[0],"modernhoney.com":[0],"momontimeout.com":[0],"momsdish.com":[0],"momswithcrockpots.com":[0],"mountainmamacooks.com":[0],"mp1st.com":[0],"mtgdecks.net":[0],"mtgsalvation.com":[0],"muybuenoblog.com":[0],"mybakingaddiction.com":[0],"myballard.com":[0],"mycolombianrecipes.com":[0],"mygluten-freekitchen.com":[0],"mykoreankitchen.com":[0],"mynaturalfamily.com":[0],"myquietkitchen.com":[0],"nasdaqfutures.org":[25],"natashaskitchen.com":[0],"naturallieplantbased.com":[0],"neighborfoodblog.com":[0],"neverness.gg":[0],"nikke.gg":[0],"nomnompaleo.com":[0],"nosidebar.com":[0],"notateslaapp.com":[0],"nourishedbynic.com":[0],"nudecams.xxx":[1],"nursefern.com":[0],"nutmegnanny.com":[0],"oei.la":[24],"oggitreviso.it":[8],"ohsheglows.com":[0],"ohsweetbasil.com":[0],"oii.la":[3],"oilprice.com":[0],"oko.sh":[27],"okpeliz.com":[1],"olgasflavorfactory.com":[0],"onceuponachef.com":[0],"onehack.us":[1],"onepiece.gg":[0],"onionringsandthings.com":[0],"ontariofarmer.com":[0],"ootrandomizer.com":[0],"opentunnel.net":[28],"openxh.com":[2],"openxh1.com":[2],"orchidbliss.com":[0],"osxdaily.com":[0],"ourbestbites.com":[0],"overclock.net":[0],"padresmission.com":[0],"paleomg.com":[0],"panlasangpinoy.com":[0],"pantrymama.com":[0],"parade.com":[0],"paste-drop.com":[9],"pcguide.com":[0],"pickyeaterblog.com":[0],"pinchofyum.com":[0],"pipandebby.com":[0],"platingsandpairings.com":[0],"play.nova.bg":[29],"player.amperwave.net":[30],"player.pl":[31],"playingmtg.com":[0],"pokemontcgzone.com":[0],"polsatboxgo.pl":[21],"polsatnews.pl":[21],"polsatsport.pl":[21],"pomofocus.io":[8],"poszkole.pl":[32],"premeditatedleftovers.com":[0],"preppykitchen.com":[0],"pressurecookingtoday.com":[0],"prettysimplesweet.com":[0],"preventionrd.com":[0],"productivityspot.com":[0],"prydwen.gg":[0],"ptcgpocket.gg":[0],"quienhabla.mx":[1],"rachaelsgoodeats.com":[0],"rachelcooks.com":[0],"rachlmansfield.com":[0],"rainbowplantlife.com":[0],"rakuten.tv":[33],"ratracerebellion.com":[0],"rdr2.org":[0],"readcomiconline.li":[34],"realmenrealstyle.com":[0],"recipetineats.com":[0],"redcurrantbakery.com":[0],"redhousespice.com":[0],"riftbound.gg":[0],"riftdecks.com":[0],"rimworldbase.com":[1],"rogerebert.com":[0],"routech.ro":[1],"runnersblueprint.com":[0],"runningtothekitchen.com":[0],"runtothefinish.com":[0],"russianmachineneverbreaks.com":[0],"sallysbakingaddiction.com":[0],"saltandbaker.com":[0],"sarahsvegankitchen.com":[0],"savvygardening.com":[0],"sbs.com.au":[35],"scam-detector.com":[0],"scientificallysweet.com":[0],"searchenginereports.net":[1],"seasonedskilletblog.com":[0],"securegames.iwin.com":[36],"seededatthetable.com":[0],"seexh.com":[2],"sexeey.com":[37],"shadowverse.gg":[0],"sharedwebs.com":[23],"shorttrick.in":[1],"shrtslug.biz":[9],"shugarysweets.com":[0],"simple-nourished-living.com":[0],"simply-delicious-food.com":[0],"simplyquinoa.com":[0],"simplywhisked.com":[0],"simpmusic.org":[9],"skinnytaste.com":[0],"smartworld.it":[38],"snowbreak.gg":[0],"solveyourtech.com":[0],"sonixgvn.net":[39],"southernplate.com":[0],"spatuladesserts.com":[0],"spendwithpennies.com":[0],"spiceupthecurry.com":[0],"spicysouthernkitchen.com":[0],"sporked.com":[0],"sportnews.to":[40,25],"sportshub.to":[40],"spotidown.app":[9],"srvy.ninja":[9],"ssstik.io":[1],"staige.tv":[41],"stardb.gg":[0],"starwarsunlimited.gg":[0],"stephiecooks.com":[0],"stitchbyfay.com":[0],"streamcash.to":[1],"stripchat.com":[2],"studyfinds.com":[0],"studyfinds.org":[0],"stylegirlfriend.com":[0],"sugarfreelondoner.com":[0],"sundaysuppermovement.com":[0],"sweetandsavorymeals.com":[0],"swtorista.com":[0],"tablefortwoblog.com":[0],"tacoma4g.com":[0],"taming.io":[42],"tamming.io":[42],"tasteandtellblog.com":[0],"tastesbetterfromscratch.com":[0],"techbloogs.com":[1],"techjunkie.com":[0],"techmize.net":[9],"technons.com":[9],"techwiser.com":[0],"tempmaile.me":[1],"texanerin.com":[0],"the-girl-who-ate-everything.com":[0],"the5krunner.com":[0],"thebakermama.com":[0],"thebazaarzone.com":[0],"thebestcakerecipes.com":[0],"thebestideasforkids.com":[0],"thebigmansworld.com":[0],"theblondcook.com":[0],"thecafesucrefarine.com":[0],"theconsciousplantkitchen.com":[0],"thecookinchicks.com":[0],"thecookingfoodie.com":[0],"theeburgerdude.com":[0],"theendlessmeal.com":[0],"thefitchen.com":[0],"thefoodieaffair.com":[0],"theforkedspoon.com":[0],"thefpsreview.com":[0],"thegirlinspired.com":[0],"theimpulsivebuy.com":[0],"thekitchenmagpie.com":[0],"thekoreanvegan.com":[0],"thelemonbowl.com":[0],"themediterraneandish.com":[0],"theperfectloaf.com":[0],"therecipecritic.com":[0],"thescranline.com":[0],"thesimsresource.com":[43],"thestayathomechef.com":[0],"thewanderlustkitchen.com":[0],"thewoksoflife.com":[0],"thistlewoodfarms.com":[0],"thisvivaciouslife.com":[0],"thriftyfrugalmom.com":[0],"thurrott.com":[0],"tidefans.com":[0],"tidymom.net":[0],"tii.la":[27],"topshare.in":[1],"topsporter.net":[40,25],"torontosun.com":[0],"tournguide.com":[9],"toyhabits.com":[0],"tpi.li":[3],"tr.myxh.today":[2],"tr.usbxh.life":[2],"trancehost.com":[25],"traveler.gg":[0],"tutwuri.id":[1],"tvi.la":[3],"tvn24.pl":[31],"twinsdaily.com":[0],"twojapogoda.pl":[21],"twopeasandtheirpod.com":[0],"uktvplay.co.uk":[44],"uktvplay.uktv.co.uk":[44],"ultrabookreview.com":[0],"umamigirl.com":[0],"umamusume.gg":[0],"unefemme.net":[0],"uptime4.com":[1],"urbanfarmandkitchen.com":[0],"valuexh.life":[2],"vancouversun.com":[0],"veganricha.com":[0],"vegrecipesofindia.com":[0],"vidizzy.com":[37],"vidsonic.net":[9],"vincenzosplate.com":[0],"visualcapitalist.com":[0],"vod.pl":[31],"wdio.com":[0],"wearychef.com":[0],"webmatrices.com":[1],"wellplated.com":[0],"wenthere8this.com":[0],"whatgreatgrandmaate.com":[0],"whatjewwannaeat.com":[0],"whattocooktoday.com":[0],"whipperberry.com":[0],"whiteonricecouple.com":[0],"wholesomeyum.com":[0],"wnyt.com":[0],"wutheringwaves.gg":[0],"xhaccess.com":[2],"xhadult2.com":[2],"xhadult3.com":[2],"xhamster.com":[2],"xhamster.desi":[2],"xhamster.one":[2],"xhamster1.desi":[2],"xhamster10.com":[2],"xhamster12.com":[2],"xhamster13.*":[2],"xhamster14.com":[2],"xhamster15.com":[2],"xhamster16.*":[2],"xhamster17.*":[2],"xhamster18.*":[2],"xhamster18.desi":[2],"xhamster19.com":[2],"xhamster19.desi":[2],"xhamster2.com":[2],"xhamster2.desi":[2],"xhamster20.desi":[2],"xhamster22.com":[2],"xhamster27.com":[2],"xhamster3.*":[2],"xhamster3.com":[2],"xhamster4.desi":[2],"xhamster40.com":[2],"xhamster42.desi":[2],"xhamster43.desi":[2],"xhamster44.desi":[2],"xhamster46.desi":[2],"xhamster5.desi":[2],"xhamster7.com":[2],"xhamster8.com":[2],"xhamster9.com":[2],"xhamsterporno.mx":[2],"xhbig.com":[2],"xhbranch5.com":[2],"xhchannel.com":[2],"xhdate.world":[2],"xhlease.world":[2],"xhmoon5.com":[2],"xhofficial.com":[2],"xhopen.com":[2],"xhplanet2.com":[2],"xhplus.live":[2],"xhspot.com":[2],"xhtotal.com":[2],"xhtree.com":[2],"xhvid.com":[2],"xhwebsite.com":[2],"xhwebsite2.com":[2],"xhwide1.com":[2],"xhwide2.com":[2],"xhwide5.com":[2],"xswiper.com":[37],"youmath.it":[45],"yourcupofcake.com":[0],"yourhomebasedmom.com":[0],"yrtourguide.com":[9],"zenless.gg":[0],"zhangcatherine.com":[0]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["ads.adthrive.com"],["pagead2.googlesyndication.com"],["/vast\\.spot=|producerLogin=|models\\.v1st/"],["/pagead2\\.googlesyndication\\.com|inklinkor\\.com/"],["/(vast|getCode)\\?/"],["googlesyndication"],["an.yandex.ru"],["/googletagmanager\\.com\\/gtm\\.js|static\\.hotjar\\.com/"],["pagead2.googlesyndication.com","true"],["adsbygoogle"],["/advert.js"],["googleads.g.doubleclick.net"],["v.fwmrm.net/ad/"],["/ad-manager/avod/metadata"],["get_ad_targets_by_url","true"],["adoto.net"],["brightline.tv"],["adsbygoogle.js"],["googletagmanager.com/gtag/js"],["/cms_ads.js"],["/adtrue\\.com|eningspon\\.com|freychang\\.fun|orquideassp\\.com|popunder/"],["/ad.xml?"],["yandex.ru"],["/pagead2\\.googlesyndication.com|static\\.doubleclick\\.net/"],["/inklinkor\\.com|\\/tag\\.min\\.js/"],["static.doubleclick.net/instream/ad_status.js"],["/(showAds|ads?\\.min)\\.js/"],["/^(?!.*(oko\\.sh|tii\\.la)).*/ method:GET"],["ad.plus"],["/adsbygoogle|googima\\.js/"],["yield-op-idsync.live.streamtheworld.com/partnerIds"],["tvn.adocean.pl"],["redefine.hit.stat24.com"],["/springserve\\.com|cdn\\.spotxcdn\\.com\\/media\\//"],["/bidgear\\.com|mgid\\.com|pagead2\\.googlesyndication\\.com/"],["/redirector\\.googlevideo\\.com\\/videoplayback[\\s\\S]*?dclk_video_ads/"],["gtm.js"],["adpresenter.de"],["/pagead2\\.googlesyndication\\.com|adsafeprotected\\.com|adsense\\/search\\/ads\\.js|cdn\\.iubenda\\.com\\/cs\\/iubenda_cs\\.js/"],["cdn.vlitag.com"],["pubads.g.doubleclick.net/pagead/js/adsbygoogle.js"],["/adblock/advert"],["ads"],["/googletagmanager\\.com|googleoptimize\\.com|enthusiastgaming\\.net/"],["v.fwmrm.net"],["google-analytics.com"]];
const run = function preventXHR(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function preventXHR(source, propsToMatch, directive) {
    createPreventXhrCore(source, propsToMatch, false, directive);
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
  function objectToString(t) {
    return t && "object" == typeof t ? isEmptyObject(t) ? "{}" : Object.entries(t).map((function(t) {
      var n = t[0], e = t[1], o = e;
      return e instanceof Object && (o = `{ ${objectToString(e)} }`), `${n}:"${o}"`;
    })).join(" ") : String(t);
  }
  function createPreventXhrCore(e, t, r, n) {
    if ("undefined" != typeof Proxy) {
      var a = window.XMLHttpRequest.prototype.open, s = window.XMLHttpRequest.prototype.getResponseHeader, o = window.XMLHttpRequest.prototype.getAllResponseHeaders, p = new Map, l = new Map, i = {
        apply: function apply(r, n, a) {
          var s = getXhrData.apply(null, a);
          if (void 0 === t ? (logMessage(e, `xhr( ${objectToString(s)} )`, true), hit(e)) : matchRequestProps(e, t, s) && ("function" == typeof n.onreadystatechange && (s.shouldFireFirstStage = true), 
          p.set(n, s)), p.has(n) && !l.has(n)) {
            l.set(n, []);
            var o = {
              apply: function apply(e, t, r) {
                var n = l.get(t);
                return n && n.push(r), Reflect.apply(e, t, r);
              }
            };
            n.setRequestHeader = new Proxy(n.setRequestHeader, o);
          }
          return Reflect.apply(r, n, a);
        }
      }, u = {
        apply: function apply(t, s, o) {
          if (!p.has(s)) return Reflect.apply(t, s, o);
          var i, u = p.get(s), d = s.responseType, v = "", f = "", y = true;
          if ("blob" === d) v = new Blob, y = false; else if ("arraybuffer" === d) v = new ArrayBuffer(0), 
          y = false; else if ("document" === d) v = (new DOMParser).parseFromString("", "text/html"), 
          i = v, y = false; else if ("json" === d) {
            var c = "{}";
            if (n) {
              var g = generateResponseContent(n);
              null !== g ? c = g : logMessage(e, `Invalid randomize parameter: '${n}'`);
            }
            y = false;
            try {
              v = JSON.parse(c);
            } catch (e) {
              v = null;
            }
          } else if (n) {
            var w = generateResponseContent(n);
            null !== w ? (v = w, f = w) : logMessage(e, `Invalid randomize parameter: '${n}'`);
          }
          var R = new XMLHttpRequest, transitionReadyState = function transitionReadyState(t) {
            if (2 === t) {
              var {responseURL: r} = R;
              Object.defineProperties(s, {
                responseURL: {
                  value: r || u.url,
                  writable: false
                }
              });
            }
            if (4 === t) {
              var {responseXML: n} = R, a = {
                readyState: {
                  value: 4,
                  writable: false
                },
                statusText: {
                  value: "OK",
                  writable: false
                },
                responseXML: {
                  value: void 0 !== i ? i : n,
                  writable: false
                },
                status: {
                  value: 200,
                  writable: false
                },
                response: {
                  value: v,
                  writable: false
                }
              };
              y && (a.responseText = {
                value: f,
                writable: false
              }), Object.defineProperties(s, a), hit(e);
            } else Object.defineProperty(s, "readyState", {
              value: t,
              writable: true,
              configurable: true
            });
            var o = new Event("readystatechange");
            s.dispatchEvent(o);
          };
          R.addEventListener("readystatechange", (function() {
            p.get(s).shouldFireFirstStage && transitionReadyState(1);
            var e = new ProgressEvent("loadstart");
            s.dispatchEvent(e), transitionReadyState(2), transitionReadyState(3);
            var t = new ProgressEvent("progress");
            s.dispatchEvent(t), transitionReadyState(4);
          })), setTimeout((function() {
            var e = new ProgressEvent("load");
            s.dispatchEvent(e);
            var t = new ProgressEvent("loadend");
            s.dispatchEvent(t);
          }), 1), a.apply(R, [ u.method, u.url ]), (l.get(s) || []).forEach((function(e) {
            var t = e[0], r = e[1];
            R.setRequestHeader(t, r);
          }));
        }
      }, d = {
        apply: function apply(e, t, r) {
          var n = l.get(t);
          if (!n) return s.apply(t, r);
          if (!n.length) return null;
          var a = r[0].toLowerCase(), o = n.find((function(e) {
            return e[0].toLowerCase() === a;
          }));
          return o ? o[1] : null;
        }
      }, v = {
        apply: function apply(e, t) {
          var r = l.get(t);
          return r ? r.length ? r.map((function(e) {
            var t = e[0], r = e[1];
            return `${t.toLowerCase()}: ${r}`;
          })).join("\r\n") : "" : o.call(t);
        }
      };
      XMLHttpRequest.prototype.open = new Proxy(XMLHttpRequest.prototype.open, i), XMLHttpRequest.prototype.send = new Proxy(XMLHttpRequest.prototype.send, u), 
      XMLHttpRequest.prototype.getResponseHeader = new Proxy(XMLHttpRequest.prototype.getResponseHeader, d), 
      XMLHttpRequest.prototype.getAllResponseHeaders = new Proxy(XMLHttpRequest.prototype.getAllResponseHeaders, v);
    }
  }
  function generateResponseContent(r, t) {
    if (!r) return "";
    if ("true" === r) return Math.random().toString(36).slice(2).padEnd(10, "0").slice(0, 10);
    if ("emptyObj" === r) return "{}";
    if ("emptyArr" === r) return "[]";
    if ("emptyStr" === r) return "";
    if (r.startsWith("war:") || r.startsWith("join:")) return "";
    for (var e, n = /length:(\d+)(?:-(\d+))?/g, i = null; null !== (e = n.exec(r)); ) i = e;
    if (i) {
      var u = getNumberFromString(i[1]), l = i[2] ? getNumberFromString(i[2]) : u;
      if (null === u || null === l || !nativeIsFinite(u) || !nativeIsFinite(l)) return null;
      var a = u, f = l;
      if (a > f) {
        var g = a;
        a = f, f = g;
      }
      if (f > 5e5) return null;
      var o = getRandomIntInclusive(a, f), s = r.replace(/length:\d+(?:-\d+)?/g, "").trim();
      if (s) {
        return "";
      }
      return getRandomStrByLength(o);
    }
    return "";
  }
  function matchRequestProps(e, t, r) {
    if ("" === t || "*" === t) return true;
    var a, s = parseMatchProps(t);
    if (isValidParsedData(s)) {
      var n = getMatchPropsData(s);
      a = Object.keys(n).every((function(e) {
        var t = n[e], a = r[e];
        return Object.prototype.hasOwnProperty.call(r, e) && "string" == typeof a && (null == t ? void 0 : t.test(a));
      }));
    } else logMessage(e, `Invalid parameter: ${t}`), a = false;
    return a;
  }
  function getXhrData(r, t, a, e, n) {
    return {
      method: r,
      url: t,
      async: a,
      user: e,
      password: n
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
  function isValidStrPattern(t) {
    try {
      return toRegExp(t), !0;
    } catch (t) {
      return false;
    }
  }
  function isEmptyObject(t) {
    return 0 === Object.keys(t).length && !t.prototype;
  }
  function getNumberFromString(n) {
    var r = parseInt(n, 10);
    return nativeIsNaN(r) ? null : r;
  }
  function nativeIsFinite(i) {
    return (Number.isFinite || window.isFinite)(i);
  }
  function nativeIsNaN(N) {
    return (Number.isNaN || window.isNaN)(N);
  }
  function parseMatchProps(e) {
    var r = {};
    return e.split(" ").forEach((function(e) {
      var n = e.indexOf(":"), i = e.slice(0, n);
      if (function(e) {
        return getRequestProps().includes(e);
      }(i)) {
        var s = e.slice(n + 1);
        r[i] = s;
      } else r.url = e;
    })), r;
  }
  function isValidParsedData(t) {
    return Object.values(t).every((function(t) {
      return isValidStrPattern(t);
    }));
  }
  function getMatchPropsData(t) {
    var a = {};
    return Object.keys(t).forEach((function(c) {
      a[c] = toRegExp(t[c]);
    })), a;
  }
  function getRequestProps() {
    return [ "url", "method", "headers", "body", "credentials", "cache", "redirect", "referrer", "referrerPolicy", "integrity", "keepalive", "signal", "mode" ];
  }
  function getRandomIntInclusive(t, n) {
    return t = Math.ceil(t), n = Math.floor(n), Math.floor(Math.random() * (n - t + 1) + t);
  }
  function getRandomStrByLength(r) {
    for (var t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+=~", n = [], o = 0; o < r; o += 1) n.push(t.charAt(Math.floor(76 * Math.random())));
    return n.join("");
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    preventXHR.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "prevent-xhr", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
