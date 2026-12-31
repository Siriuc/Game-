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
const numbers = pickRules({"hosts":{"12thmanrising.com":[0],"247wallst.com":[1],"3addedminutes.com":[0],"4runner6g.com":[1],"9gag.com":[1],"adrenaline.com.br":[1],"afrotech.com":[1],"akinator.com":[1],"all-nationz.com":[1],"allrecipes.com":[2],"andrewzimmern.com":[1],"androidauthority.com":[3],"anguscountyworld.co.uk":[0],"antrimguardian.co.uk":[0],"aroundthefoghorn.com":[0],"arrowheadaddict.com":[0],"artnews.com":[2],"astrozop.com":[0],"aternos.org":[3],"athlonsports.com":[1],"aussieaudiomart.com":[1],"auto-swiat.pl":[4],"autobild.de":[1],"autofrage.net":[1],"automobile-catalog.com":[1],"bab.la":[1],"badgerofhonor.com":[0],"bakeplaysmile.com":[1],"ballycastlechronicle.co.uk":[0],"ballymenaguardian.co.uk":[0],"ballymenanow.co.uk":[0],"ballymoneychronicle.co.uk":[0],"bamahammer.com":[0],"banburyguardian.co.uk":[0],"base64decode.org":[1],"beargoggleson.com":[0],"bedfordtoday.co.uk":[0],"befa.lt":[1],"bestfriendsforfrosting.com":[1],"beyondtheflag.com":[0],"bg-mania.jp":[1],"biggleswadetoday.co.uk":[0],"bike-news.jp":[1],"billboard.com":[1],"birminghamworld.uk":[0],"blackandteal.com":[0],"blackpoolgazette.co.uk":[0],"blavity.com":[1],"blogredmachine.com":[0],"bloxd.io":[3],"bluemanhoop.com":[0],"boardingarea.com":[1],"boltbeat.com":[0],"bosoxinjection.com":[0],"bristolworld.com":[0],"broncosportforum.com":[1],"buchstaben.com":[1],"bucksherald.co.uk":[0],"buffalowdown.com":[0],"buienalarm.be":[0],"buienalarm.nl":[0,5],"bunsinmyoven.com":[1],"burnleyexpress.net":[0],"businessinsider.com.pl":[4],"buxtonadvertiser.co.uk":[0],"bz-berlin.de":[1],"cafedelites.com":[1],"calculatorsoup.com":[1],"calgaryherald.com":[1],"calgarysun.com":[1],"canada.com":[1],"caneswarning.com":[0],"canoe.com":[1],"canuckaudiomart.com":[1],"capital.fr":[1],"cardcluster.com":[1],"carlowlive.ie":[0],"catcrave.com":[0],"chad.co.uk":[0],"chamsko.pl":[3,6],"cheezburger.com":[1],"chelseasmessyapron.com":[1],"chloeting.com":[1],"chopchat.com":[0],"cinemar.cc":[7],"clarelive.ie":[0],"climbingtalshill.com":[0],"cloudfam.io":[8],"coachweb.com":[1],"colerainechronicle.co.uk":[0],"colerainenow.co.uk":[0],"collinsdictionary.com":[1],"computerbild.de":[1],"computerfrage.net":[1],"consejosytrucos.co":[1],"conselhosetruques.com":[1],"consiglietrucchi.com":[1],"content.st":[9],"corklive.ie":[0],"cotemaison.fr":[1],"countrylife.co.uk":[0],"cracked.com":[1],"crayonsandcravings.com":[1],"criczop.com":[0],"crosswordsolver.com":[1],"cubbiescrib.com":[0],"cybertruckownersclub.com":[1],"daily.co.jp":[1],"dailyknicks.com":[0],"dairylandexpress.com":[0],"daventryexpress.co.uk":[0],"dawindycity.com":[0],"dawnofthedawg.com":[0],"deadline.com":[1],"deltiasgaming.com":[1],"derbyshiretimes.co.uk":[0],"derbyworld.co.uk":[0],"derryjournal.com":[0],"derrynow.com":[0],"detroitjockcity.com":[0],"dewsburyreporter.co.uk":[0],"dexerto.com":[1],"dict.cc":[1],"dictionary.cambridge.org":[1,3],"dinneratthezoo.com":[1],"dinnersdishesanddesserts.com":[1],"divinedaolibrary.com":[1],"dnevnik.hr":[1],"dodgersway.com":[0],"doncasterfreepress.co.uk":[0],"donegallive.ie":[0],"doviz.com":[1],"driving.ca":[1],"dundalkdemocrat.ie":[0],"eatingwell.com":[1],"ebonybird.com":[0],"edinburghnews.scotsman.com":[1,0],"edmontonjournal.com":[1],"edmontonsun.com":[1],"edziecko.pl":[3],"egitim.net.tr":[1],"egolf.jp":[1],"eirebheo.ie":[0],"elnacional.cat":[1],"embedplayer.xyz":[10],"euronews.com":[11],"exceljet.net":[1],"exetertoday.co.uk":[0],"express.co.uk":[1],"expressandstar.com":[0],"f150gen14.com":[1],"f150lightningforum.com":[1],"faitsfizzle.fr":[1],"fakt.pl":[4],"falkirkherald.co.uk":[0],"fandom.com":[1],"fansided.com":[1,0],"farminglife.com":[0],"feedzop.com":[0],"fibwatch.art":[12],"fifetoday.co.uk":[0],"financialpost.com":[1],"finanzfrage.net":[1],"fitbook-magazine.com":[0],"fitbook.de":[1],"fizzlefacts.com":[1],"fizzlefakten.de":[1],"fmovies.nz":[13],"fmradiofree.com":[0],"followfollow.com":[1],"foodandwine.com":[1],"football-ukraine.com":[1],"fossbytes.com":[1],"fourfourtwo.com":[1,0],"freemcserver.net":[3],"gamebanana.com":[1],"gamesider.com":[0],"gamesradar.com":[0],"gamewith.jp":[2],"gamezop.com":[0],"gamezop.io":[0],"gamingbible.com":[1],"gardeningknowhow.com":[0],"gazeta.pl":[3],"gbmwolverine.com":[0],"gearjunkie.com":[2],"geo.fr":[1],"gerbeaud.com":[1],"gesundheitsfrage.net":[1],"girlschannel.net":[1],"glasgowworld.com":[0],"glianec.com":[1],"gmenhq.com":[0],"goldderby.com":[1],"gonnawantseconds.com":[1],"goodto.com":[0],"greenwichmeantime.com":[1],"gry-online.pl":[1],"guitarplayer.com":[0],"gutefrage.net":[1],"hailfloridahail.com":[0],"halifaxcourier.co.uk":[0],"hanimehentai.tv":[14],"happyinshape.com":[1],"harboroughmail.co.uk":[0],"hardwoodhoudini.com":[0],"harpersbazaar.fr":[0],"harrogateadvertiser.co.uk":[0],"hartlepoolmail.co.uk":[0],"hbrfrance.fr":[1],"hechosfizzle.com":[1],"helpdeskgeek.com":[1],"hemeltoday.co.uk":[0],"higherorlowergame.com":[1],"hk01.com":[1,15],"hna.de":[1],"hochi.news":[1],"hollywoodlife.com":[1],"hollywoodreporter.com":[1],"homesicktexan.com":[1],"hookemheadlines.com":[0],"horseshoeheroes.com":[0],"housethathankbuilt.com":[0],"hucknalldispatch.co.uk":[0],"huskercorner.com":[0],"iambaker.net":[1],"idlixku.com":[16,17],"index.hr":[2,18],"indiewire.com":[1],"infinitybuilds.gg":[3],"infinityfree.com":[1],"inishlive.ie":[0],"insidetheiggles.com":[0],"internetradio-horen.de":[0],"inverse.com":[1],"ireland-live.ie":[0],"itavisen.no":[1],"jamjarkitchen.com":[1],"jaysjournal.com":[0],"jikayosha.jp":[1],"jlwranglerforums.com":[1],"julieseatsandtreats.com":[1],"justblogbaby.com":[0],"kckingdom.com":[0],"keizai.biz":[1],"kildarenow.com":[0],"kilkennypeople.ie":[0],"kingjamesgospel.com":[0],"km77.com":[1],"komputerswiat.pl":[4],"kurashiru.com":[1],"kuruma-news.jp":[1],"lakeshowlife.com":[0],"lancasterguardian.co.uk":[0],"langenscheidt.com":[1],"laptopmag.com":[3],"lasisa.net":[1],"laurenslatest.com":[1],"ldoceonline.com":[1],"leaderpost.com":[1],"learnmetrics.com":[1],"leightonbuzzardonline.co.uk":[0],"leinsterexpress.ie":[0],"leinsterleader.ie":[0],"leitrimobserver.ie":[0],"lejdd.fr":[1],"lep.co.uk":[0],"lerobert.com":[1],"letemsvetemapplem.eu":[6],"letterkennylive.ie":[0],"lfpress.com":[1],"lifeintheuktestweb.co.uk":[3],"lifewire.com":[1],"limerickleader.ie":[0],"lincolnshireworld.com":[0],"liquor.com":[1],"liveandletsfly.com":[1],"liverpoolworld.uk":[0],"livescience.com":[1,0],"lombardiave.com":[0],"londonworld.com":[0],"longfordleader.ie":[0],"looopings.nl":[1],"love4u.net":[19],"lurgannow.co.uk":[0],"lutontoday.co.uk":[0],"macanevowners.com":[1],"macheforum.com":[1],"magesy.blog":[20],"magmix.jp":[1],"majorleaguepickleball.co":[1],"makeitmeme.com":[3],"mamastar.jp":[1],"manchestereveningnews.co.uk":[1],"manchesterworld.uk":[1,0],"marthastewart.com":[1],"mavericktruckclub.com":[1,18],"mayonews.ie":[0],"medonet.pl":[4],"melaterevancha.com":[1],"meltontimes.co.uk":[0],"mentalfloss.com":[0],"merinfo.se":[1],"merkmal-biz.jp":[1],"merkur.de":[1],"meteoradar.co.uk":[0],"meteovista.be":[5],"meteox.com":[0],"milestomemories.com":[1],"miltonkeynes.co.uk":[0],"minecraftskins.com":[3],"montrealgazette.com":[1],"mopo.de":[1],"moto.pl":[3],"motorbikecatalog.com":[1],"motorcitybengals.com":[0],"motorradfrage.net":[1],"motorsport.com":[1],"mrexcel.com":[1],"musicradar.com":[0],"musigardeningknowhow.com":[0],"musketfire.com":[0],"myhomebook-magazine.com":[0],"myhomebook.de":[1],"myinstants.com":[1],"myrecipes.com":[1],"natalie.mu":[1],"nationalpost.com":[1],"nationalreview.com":[1],"nationalworld.com":[0],"nemzetisport.hu":[1],"nenaghlive.ie":[0],"neoseeker.com":[1],"netvasco.com.br":[1],"newatlas.com":[1],"newcastleworld.com":[1,0],"newrydemocrat.com":[0],"newryreporter.com":[0],"newsletter.co.uk":[0],"nextchessmove.com":[21],"nexttv.com":[0],"nflspinzone.com":[0],"nicomanga.com":[19],"niederschlagsradar.de":[0],"nihonkuni.com":[19],"nikkansports.com":[2],"ninernoise.com":[0],"northamptonchron.co.uk":[0],"northantstelegraph.co.uk":[0],"northdevongazette.co.uk":[0],"northernconstitution.co.uk":[0],"northernirelandworld.com":[1,0],"northumberlandgazette.co.uk":[0],"notebookcheck-cn.com":[1,6],"notebookcheck-hu.com":[1,6],"notebookcheck-ru.com":[1,6],"notebookcheck-tr.com":[1,6],"notebookcheck.biz":[1,6],"notebookcheck.com":[1,6],"notebookcheck.info":[1,6],"notebookcheck.it":[1,6],"notebookcheck.net":[1,6],"notebookcheck.nl":[1,6],"notebookcheck.org":[1,6],"notebookcheck.pl":[1,6],"notebookcheck.se":[1,6],"nottinghamworld.com":[0],"nouvelobs.com":[1],"nugglove.com":[0],"oeffnungszeitenbuch.de":[1],"offalyexpress.ie":[0],"omnicalculator.com":[1],"onceuponachef.com":[1],"onemileatatime.com":[1],"onet.pl":[4],"onlineradiobox.com":[2],"ontariofarmer.com":[1],"oraridiapertura24.it":[1],"oricon.co.jp":[1],"osuskinner.com":[0],"otonanswer.jp":[1],"ottawacitizen.com":[1],"ottawasun.com":[1],"outlooknews.co.uk":[0],"oxfordlearnersdictionaries.com":[1],"pakkotoisto.com":[1],"parade.com":[1],"parents.com":[1],"pcgamebenchmark.com":[1],"pcgamer.com":[1,0],"pcgamesn.com":[1],"perezhilton.com":[1],"petbook-magazine.com":[0],"petbook.de":[1],"peterboroughtoday.co.uk":[0],"phinphanatic.com":[0],"pistonpowered.com":[0],"player.kinoton.cc":[7],"plejada.pl":[4],"plotek.pl":[3],"pockettactics.com":[1],"pons.com":[1],"poradyiwskazowki.pl":[1],"portsmouth.co.uk":[1,0],"predominantlyorange.com":[0],"programme-tv.net":[1],"przegladsportowy.onet.pl":[1],"punchestownlive.ie":[0],"pvpoke-re.com":[22],"quizzop.com":[0],"radio-australia.org":[0],"radio-danmark.dk":[0],"radio-hrvatska.com":[0],"radio-norge.org":[0],"radio-osterreich.at":[0],"ramblinfan.com":[0],"rawinu.com":[19],"realhomes.com":[0],"realhousemoms.com":[1],"redbirdrants.com":[0],"redcurrantbakery.com":[1],"reisefrage.net":[1],"resultadostris.com":[1],"reverso.net":[1],"reviewingthebrew.com":[0],"riggosrag.com":[0],"ripcityproject.com":[0],"risingapple.com":[0],"robbreport.com":[1],"rollingstone.com":[1],"rotherhamadvertiser.co.uk":[0],"rumbunter.com":[0],"russianmachineneverbreaks.com":[1],"saita-puls.com":[2],"sat24.com":[0],"satkurier.pl":[3],"savvysavingcouple.net":[1],"scarletandgame.com":[0],"scotsman.com":[0],"scribd.com":[1],"section215.com":[0],"seriousaboutrl.com":[0],"seriouseats.com":[1],"shieldsgazette.com":[0],"shinden.pl":[23,3],"shortlist.com":[0],"shropshirestar.com":[0],"sidelionreport.com":[0],"simplyrecipes.com":[1],"sinemalar.com":[1],"skinmc.net":[1],"slapthesign.com":[0],"slideshare.net":[1],"sodomojo.com":[0],"sourceforge.net":[1],"sport.pl":[3],"sportico.com":[1],"sportlerfrage.net":[1],"stillcurtain.com":[0],"stormininnorman.com":[0],"stornowaygazette.co.uk":[0],"strabaneweekly.co.uk":[0],"stripehype.com":[0],"sunderlandecho.com":[1,0],"surreyworld.co.uk":[0],"sussexexpress.co.uk":[1,0],"tablefortwoblog.com":[1],"tacoma4g.com":[1],"taycanforum.com":[1],"tbsradio.jp":[1],"techbook-magazine.com":[0],"techbook.de":[1],"techlearning.com":[0],"techradar.com":[0],"thatballsouttahere.com":[0],"thegunnysack.com":[1],"thejetpress.com":[0],"thelandryhat.com":[0],"thelayoff.com":[1],"themoorlander.co.uk":[0],"thenation.com":[1],"thepewterplank.com":[0],"theprovince.com":[1],"thescarboroughnews.co.uk":[0],"thesmokingcuban.com":[0],"thesoccermomblog.com":[1],"thesouthernreporter.co.uk":[0],"thespruceeats.com":[1],"thestar.co.uk":[0],"thestarphoenix.com":[1],"thestreet.com":[24,21],"thetruthaboutcars.com":[1],"theverge.com":[6],"thevikingage.com":[0],"theweek.com":[3],"thingiverse.com":[1],"thoughtco.com":[1],"thunderousintentions.com":[0],"tibiopedia.pl":[3],"tipperarylive.ie":[0],"tippsundtricks.co":[1],"tips-and-tricks.co":[1],"tipsandtricksarab.com":[1],"tipsandtricksjapan.com":[1],"tipsandtrickskorea.com":[1],"tipsenweetjes.nl":[1],"tj.news":[1],"tomsguide.com":[0],"tomshardware.com":[1,0],"toptenreviews.com":[0],"torbayweekly.co.uk":[0],"torontosun.com":[1],"totallysnookered.com":[0],"toyokeizai.net":[1],"trafficnews.jp":[1],"travelbook-magazine.com":[0],"travelbook.de":[1],"travelnoire.com":[1],"treehugger.com":[1],"trilltrill.jp":[1],"trucs-et-astuces.co":[1],"tunebat.com":[1],"tvtechnology.com":[3],"tvtv.us":[1],"twopeasandtheirpod.com":[1],"tyronecon.co.uk":[0],"tyronecourier.co.uk":[0],"ukaudiomart.com":[1],"ulstergazette.co.uk":[0],"umogames.com":[0],"uppercutmma.com":[3,0],"upstyledaily.com":[1],"urbandictionary.com":[1],"urldecoder.org":[1],"usaudiomart.com":[1],"vague.style":[1],"valleyofthesuns.com":[0],"vancouversun.com":[1],"variety.com":[1],"vibe.com":[1],"voici.fr":[1],"wakefieldexpress.co.uk":[0],"walesonline.co.uk":[1],"wargamer.com":[1],"warwickshireworld.com":[0],"watchdocumentaries.com":[1],"waterfordlive.ie":[0],"webdesignledger.com":[6],"weeronline.nl":[5],"weerplaza.nl":[1,0],"weerslag.nl":[0],"weloma.*":[19],"welt.de":[1],"whodatdish.com":[0],"wielerrevue.nl":[1],"wigantoday.net":[0],"willyweather.com":[1],"willyweather.com.au":[2],"windowscentral.com":[1,0],"windsorstar.com":[1],"wordshake.com":[1],"worksopguardian.co.uk":[0],"wort-suchen.de":[1],"woxikon.de":[1],"wwd.com":[1],"wykop.pl":[25,26,3,6],"xdownloaderz.com":[27],"yanksgoyard.com":[0],"yorkshireeveningpost.co.uk":[1,0],"yorkshirepost.co.uk":[1,0],"yourlurgan.com":[0],"zeilen.nl":[1],"zekamashi.net":[2],"zygomatic.arkadiumarena.com":[28]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["Element.prototype.setAttribute","1","replace:/.+(error-report|new Promise|:window|&&window,|\\|\\|window,|void 0\\]|html-load\\.com[\\s\\S]*_onerror).+//g"],["Element.prototype.setAttribute","1","replace:/.+(error-report|new Promise|:\\[?window,|&&window,|\\|\\|window,|void 0\\]|\\)\\.join\\(String\\.fromCharCode|html-load\\.com[\\s\\S]*_onerror).+//g"],["HTMLScriptElement.prototype.setAttribute","1","replace:/.+(error-report|new Promise|:\\[?window,|&&window,|\\|\\|window,|void 0\\]|\\)\\.join\\(String\\.fromCharCode|html-load\\.com[\\s\\S]*_onerror).+//g"],["Function","1","replace:/^([A-Za-z_$][\\w$]*\\(\\);)(?=[\\s\\S]*report\\.error-report\\.com)(?=[\\s\\S]*html-load\\.com)[\\s\\S]*$/$1/"],["JSON.parse","0","null","/^\"[\\s\\S]*(?:AdsBot-Google[\\s\\S]*adscanner[\\s\\S]*atob\\(|window\\.adshield\\.isAdBlockerDetected)/"],["Range.prototype.createContextualFragment","0","<script></script>","html-load.com"],["document.querySelectorAll","0","replace:/^(?:link|style|link,style)$/html > noop/","style"],["String.prototype.indexOf","0","\"none\"","VAST"],["Blob","0","emptyArr","/\\(.+\\.data\\.url/"],["Promise.prototype.then","0","throwFunc","hit.join"],["Document.prototype.querySelector","0","body","ads-direct-link"],["Document.prototype.createElement","0","replace:/^script$/div/","script","inlineScript"],["sessionStorage.getItem","0","no_ads","w2pass_"],["Document.prototype.getElementById","0","__next","adstag-"],["fetch","0","/no_ads","www/delivery/fc.php"],["HTMLScriptElement.prototype.setAttribute","1","replace:/.*(async[\\s]*\\(\\)[\\s]*=>[\\s]*\\{[\\s]*try[\\s]*\\{[\\s]*(const|var)[\\s]*e[\\s]*=[\\s]*e[\\s]*=>|if[\\s]*\\(await eval\\(|[a-z]\\([a-z]\\),setTimeout\\(\\(\\(\\)=>\\{[a-z]\\(!1\\)|\\(async\\(\\)=>[\\s\\S]*?\\(\\)=>eval\\)?,.:|\\(async \\(\\) =>[\\s\\S]*?\\(\\) => eval\\)?,\\n.*.:|:\\(\\)=>eval|;\\(async\\(\\)=>\\{\\([\\s\\S]*?:void 0\\|\\|window,|;\\(async\\(\\)=>\\{\\([\\s\\S]*?:\\d&&window,|\\(function\\(\\)\\{function[\\s\\S]*]===undefined\\)\\{var[\\s\\S]*:-0x|\\.adshield\\.|;\\(async\\(\\)=>\\{[\\s\\S]*?,..?:('|\")|\\.join\\(String\\.fromCharCode.*?\\(async\\(\\)=>\\{var).*//g"],["Math.max","0","0","/^7$/"],["Math.max","1","0","/^7$/"],["Object.create","0","json:{\"ll\":true}","null","inlineScript"],["String.prototype.includes","0","unlock","unlock"],["Promise.prototype.then","0","noopFunc","/ADS-ONLY-ONE|epicMessages/"],["Element.prototype.setAttribute","1","replace:/.+error-report.+//g"],["String.prototype.indexOf","0","/","/premium"],["Document.prototype.querySelectorAll","0","body","[id^=\"spolecznosci-\"] iframe"],["JSON.parse","0","replace:/\"AdShield\":{\"isEnabled\":true}/\"AdShield\":{\"isEnabled\":false}/","AdShield"],["Array.from","0","replace:/.*\\/dn\\/ads\\?.*//g","/dn/ads?"],["TextEncoder.prototype.encode","0","replace:/.*\\/dn\\/ads\\?.*//g","/dn/ads?"],["Array.prototype.some","0","falseFunc","/\\.offsetHeight\\s*\\|\\|\\s*0\\s*===/"],["JSON.parse","0","replace:/\"prerollEnabled\":true/\"prerollEnabled\":false/","prerollEnabled"]];
const run = function trustedReplaceArgument(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function trustedReplaceArgument(source, methodPath, argumentIndex, argumentValue, pattern) {
    var stack = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : "";
    var verbose = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : "false";
    if ((!methodPath || !argumentIndex || !argumentValue) && verbose === "false" || !methodPath && verbose === "true") {
      return;
    }
    var SHOULD_LOG_ONLY = verbose === "true" && !argumentIndex && !argumentValue && !pattern && !stack;
    var MARKERS = {
      JSON: "json:",
      REPLACE: "replace:"
    };
    var constantValue;
    var replaceRegexValue = "";
    var shouldReplaceArgument = false;
    if (argumentValue.startsWith(MARKERS.REPLACE)) {
      var replacementRegexPair = extractRegexAndReplacement(argumentValue);
      if (!replacementRegexPair) {
        logMessage(source, `Invalid argument value format: ${argumentValue}`);
        return;
      }
      replaceRegexValue = replacementRegexPair.regexPart;
      constantValue = replacementRegexPair.replacementPart;
      shouldReplaceArgument = true;
    } else if (argumentValue.startsWith(MARKERS.JSON)) {
      try {
        constantValue = JSON.parse(argumentValue.slice(MARKERS.JSON.length));
      } catch (error) {
        logMessage(source, `Invalid JSON argument value: ${argumentValue}`);
        return;
      }
    } else {
      var emptyArr = noopArray();
      var emptyObj = noopObject();
      if (argumentValue === "undefined") {
        constantValue = undefined;
      } else if (argumentValue === "false") {
        constantValue = false;
      } else if (argumentValue === "true") {
        constantValue = true;
      } else if (argumentValue === "null") {
        constantValue = null;
      } else if (argumentValue === "emptyArr") {
        constantValue = emptyArr;
      } else if (argumentValue === "emptyObj") {
        constantValue = emptyObj;
      } else if (argumentValue === "noopFunc") {
        constantValue = noopFunc;
      } else if (argumentValue === "noopCallbackFunc") {
        constantValue = noopCallbackFunc;
      } else if (argumentValue === "trueFunc") {
        constantValue = trueFunc;
      } else if (argumentValue === "falseFunc") {
        constantValue = falseFunc;
      } else if (argumentValue === "throwFunc") {
        constantValue = throwFunc;
      } else if (argumentValue === "noopPromiseResolve") {
        constantValue = noopPromiseResolve;
      } else if (argumentValue === "noopPromiseReject") {
        constantValue = noopPromiseReject;
      } else if (/^-?\d+$/.test(argumentValue)) {
        constantValue = parseFloat(argumentValue);
        if (nativeIsNaN(constantValue)) {
          return;
        }
      } else {
        constantValue = argumentValue;
      }
    }
    var getPathParts = getPropertyInChain;
    var {base: base, chain: chain, prop: prop} = getPathParts(window, methodPath);
    if (typeof chain !== "undefined") {
      logMessage(source, `Could not reach the end of the prop chain: ${methodPath}`);
      return;
    }
    var methodOwner = getMethodOwner(base, prop);
    var nativeMethod = methodOwner[prop];
    if (!nativeMethod || typeof nativeMethod !== "function") {
      logMessage(source, `Could not retrieve the method: ${methodPath}`);
      return;
    }
    var stringifyObject = function stringifyObject(obj) {
      return JSON.stringify(obj, (function(key, value) {
        return typeof value === "function" ? value.toString() : value;
      }));
    };
    var createFormattedMessage = function createFormattedMessage(args) {
      var when = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "original";
      var formattedArgs = args.map((function(arg, index) {
        if (typeof arg === "object" && arg !== null) {
          try {
            return `${index}: ${stringifyObject(arg)} // Object converted to string`;
          } catch (e) {
            return `${index}: ${String(arg)} // Object conversion failed`;
          }
        }
        return `${index}: ${String(arg)}`;
      }));
      var message = `${methodPath} ${when} arguments:\n${formattedArgs.join(",\n")}`;
      return message;
    };
    var checkArgument = function checkArgument(arg) {
      if (stack && !matchStackTrace(stack, (new Error).stack || "")) {
        return false;
      }
      if (pattern) {
        if (typeof arg === "object" && arg !== null) {
          try {
            var argString = stringifyObject(arg);
            return !!argString && toRegExp(pattern).test(argString);
          } catch (error) {
            logMessage(source, `Failed to stringify argument: ${getThrownValueMessage(error)}`);
          }
        }
        var argumentContent = String(arg);
        return !!argumentContent && toRegExp(pattern).test(argumentContent);
      }
      return true;
    };
    var replaceTargetArgument = function replaceTargetArgument(argumentsList) {
      var argumentToReplace = argumentsList[Number(argumentIndex)];
      if (shouldReplaceArgument) {
        var argumentString = String(argumentToReplace);
        var replacedArgument = argumentString.replace(replaceRegexValue, constantValue);
        if (replacedArgument !== argumentString) {
          argumentsList[Number(argumentIndex)] = replacedArgument;
        }
      } else {
        argumentsList[Number(argumentIndex)] = constantValue;
      }
    };
    var isMatchingSuspended = false;
    var processArguments = function processArguments(argumentsList) {
      isMatchingSuspended = true;
      try {
        if (verbose === "true") {
          var formattedMessage = createFormattedMessage(argumentsList);
          logMessage(source, formattedMessage);
        }
        if (SHOULD_LOG_ONLY) {
          return argumentsList;
        }
        var argumentToReplace = argumentsList[Number(argumentIndex)];
        var shouldSetArgument = checkArgument(argumentToReplace);
        if (!shouldSetArgument) {
          return argumentsList;
        }
        var modifiedArguments = argumentsList.slice();
        replaceTargetArgument(modifiedArguments);
        if (verbose === "true") {
          var _formattedMessage = createFormattedMessage(modifiedArguments, "modified");
          logMessage(source, _formattedMessage);
        }
        hit(source);
        return modifiedArguments;
      } catch (error) {
        logMessage(source, `Unexpected error during argument replacement: ${getThrownValueMessage(error)}`);
        return argumentsList;
      } finally {
        isMatchingSuspended = false;
      }
    };
    var applyWrapper = function applyWrapper(target, thisArg, argumentsList) {
      if (isMatchingSuspended || methodOwner !== base && thisArg !== base) {
        return Reflect.apply(target, thisArg, argumentsList);
      }
      return Reflect.apply(target, thisArg, processArguments(argumentsList));
    };
    var constructWrapper = function constructWrapper(target, argumentsList, newTarget) {
      if (isMatchingSuspended) {
        return Reflect.construct(target, argumentsList, newTarget);
      }
      return Reflect.construct(target, processArguments(argumentsList), newTarget);
    };
    var objectHandler = {
      apply: applyWrapper,
      construct: constructWrapper,
      get: getFunctionProxyProperty
    };
    methodOwner[prop] = new Proxy(nativeMethod, objectHandler);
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
  function noopArray() {
    return [];
  }
  function noopObject() {
    return {};
  }
  function noopCallbackFunc() {
    return noopFunc;
  }
  function noopFunc() {}
  function trueFunc() {
    return true;
  }
  function falseFunc() {
    return false;
  }
  function throwFunc() {
    throw new Error;
  }
  function noopPromiseReject() {
    return Promise.reject();
  }
  function noopPromiseResolve() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "{}", t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "", s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "basic";
    if ("undefined" != typeof Response) {
      var n = new Response(e, {
        headers: {
          "Content-Length": `${e.length}`
        },
        status: 200,
        statusText: "OK"
      });
      return "opaque" === s ? Object.defineProperties(n, {
        body: {
          value: null
        },
        status: {
          value: 0
        },
        ok: {
          value: false
        },
        statusText: {
          value: ""
        },
        url: {
          value: ""
        },
        type: {
          value: s
        }
      }) : Object.defineProperties(n, {
        url: {
          value: t
        },
        type: {
          value: s
        }
      }), Promise.resolve(n);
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
  function getMethodOwner(t, e) {
    try {
      if ("undefined" != typeof Storage && t instanceof Storage && !Object.prototype.hasOwnProperty.call(t, e)) return Storage.prototype;
    } catch (t) {}
    return t;
  }
  function getFunctionProxyProperty(t, r, e) {
    if ("toString" === r) {
      var n = Reflect.getOwnPropertyDescriptor(t, r);
      if (!n || n.configurable) return t.toString.bind(t);
    }
    return Reflect.get(t, r, e);
  }
  function extractRegexAndReplacement(e) {
    if (e) {
      var r = e.slice(8), t = "";
      if (r.endsWith("/g") && (r = r.slice(0, -1), t = "g"), r.startsWith("/") && r.endsWith("/")) {
        for (var i = r.slice(1, -1), a = -1, c = 0; c < i.length; c += 1) if ("/" === i[c]) {
          for (var f = false, n = c - 1; n >= 0 && "\\" === i[n]; ) f = !f, n -= 1;
          if (!f) {
            a = c;
            break;
          }
        }
        if (-1 !== a) {
          var s = `/${i.slice(0, a)}/${t}`, l = i.slice(a + 1);
          if (s && "//" !== s) {
            var g;
            try {
              g = toRegExp(s);
            } catch (e) {
              return;
            }
            if (g) return {
              regexPart: g,
              replacementPart: l
            };
          }
        }
      }
    }
  }
  function logMessage(e, o) {
    var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], a = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3], {name: n, verbose: g} = e;
    if (r || g) {
      var i = console.log;
      a ? i(`${n}: ${o}`) : Array.isArray(o) ? i(`${n}:`, ...o) : i(`${n}:`, o);
    }
  }
  function getThrownValueMessage(t) {
    if (null === t || "object" != typeof t && "function" != typeof t) return String(t);
    try {
      var {message: e} = t;
      return "string" == typeof e ? e : "";
    } catch (t) {
      return "";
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
  function nativeIsNaN(N) {
    return (Number.isNaN || window.isNaN)(N);
  }
  function isEmptyObject(t) {
    return 0 === Object.keys(t).length && !t.prototype;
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
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    trustedReplaceArgument.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "trusted-replace-argument", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
