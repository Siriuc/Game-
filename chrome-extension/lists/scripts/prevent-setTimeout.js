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
const numbers = pickRules({"hosts":{"10alert.com":[0],"1337x.*":[1],"1337x.unblockit.*":[1],"173.249.8.3":[2],"1l1l.to":[1],"1minx.com":[3],"1qwebplay.xyz":[4],"1stream.top":[1],"2minx.com":[3],"398fitus.com":[5],"3dscias.blogspot.com":[6],"3minx.com":[3],"46matome.net":[7],"4download.net":[6],"4khd.com":[8],"4up.pics":[3],"555fap.com":[3],"720pstream.*":[1],"9-anime.me":[9],"9anime-hub.com":[9],"9animetv.to":[4],"aclsports.com":[10],"adnade.net":[6],"adslink.pw":[2],"ai18.pics":[3],"airlive.net":[11],"airportinfo.live":[12],"aktion-holz.de":[6],"alfalfalfa.com":[7],"alliancex.org":[13],"allinoneblog.duckdns.org":[14],"an1me.nl":[2],"anarchy-stream.com":[1],"anihatsu.com":[7],"anime-jav.com":[3],"anime3rb.com":[15],"animesa.net":[9],"animeshqip.org":[16,17],"animevietsub.id":[18],"anon.tools":[19],"anonyviet.com":[2],"anroll.net":[1],"antiyoutuber.cz":[20],"apkmagic.com.ar":[2],"apkmody.io":[4],"apollo.lv":[21],"app.tobari.moe":[22],"appleware.dev":[23],"apply.gokiwi.in":[24],"apps2app.com":[25],"aqua2ch.net":[7],"aquiyahorajuegos.net":[26],"arcasiangrocer.store":[4],"arceusxdownload.com":[27],"arcfly.net":[28],"arkadium.com":[29],"arldeemix.com":[23],"as9u7bgh9.com":[30],"asianporn.li":[31],"asiaon.top":[32],"atlanticcitywebcam.com":[33],"atomixhq.*":[1],"audiotag.info":[34],"auto-swiat.pl":[35],"autto.at":[36],"avnsgames.com":[37],"avtodor-tr.ru":[38],"b2bhint.com":[39,40],"babiato.tech":[41],"badassdownloader.com":[42],"baddiehub.com":[26],"badmouth1.com":[43],"balticlivecam.com":[44],"bdstream.site":[45],"be7alat.site":[46],"beermoneyforum.com":[47],"bgmiesports.in":[48],"binaryfork.com":[49],"bingotingo.com":[2],"biolink.webtena.com":[50],"bitnova.info":[23],"blackwidof.org":[3],"blog.40ch.net":[6],"blog.esuteru.com":[7,43],"blog.livedoor.jp":[7,43],"bloground.ro":[2],"bootdey.com":[51],"boxingstreams.me":[52],"brisbanedevelopment.com":[28],"browser.lol":[32],"buffed.de":[6],"buffsports.stream":[4],"bunkr.sk":[53],"businessinsider.com.pl":[35],"bypass.link":[54],"calculate.plus":[55],"calculator-online.net":[56],"calculatored.com":[24],"calyro.biz":[30],"camhub.*":[57],"camhub.one":[57],"cap3.monster":[24,58],"cap3.sbs":[24,58],"cardscanner.co":[59],"carensureplan.com":[60],"carscoops.com":[7,43],"celebfapper.com":[61],"cellmapper.net":[62],"chamsko.pl":[63],"chaturflix.cam":[64],"cheapou.site":[46],"cheatermad.com":[65],"cheatography.com":[66],"chinese-pics.com":[3],"chinese-pics.vip":[3],"choco0202.work":[7],"chronicle.com":[67],"cinecloud.site":[68],"cinemakottaga.*":[2],"circle-sports.com":[69],"circuitdigest.com":[70],"claimrbx.gg":[71],"claudelog.com":[72],"client.falixnodes.net":[73],"cn-av.com":[3],"cnpics.org":[3],"cnxx.me":[3],"code2care.org":[74],"conversationexchange.com":[6],"cool-style.com.tw":[7,43],"coolsoft.altervista.org":[75],"cosplay-xxx.com":[3],"cosplay18.pics":[3],"cosplaytele.vip":[3],"cozadzien.pl":[76],"cricplay2.xyz":[1],"cruciverba.it":[43],"cruisingearth.com":[77],"cyclingtiz.live":[78],"daddyhd.com":[1],"daddylive.*":[1],"daddylivehd.*":[1],"daemon-hentai.com":[6,79],"dailyboulder.com":[11,10],"dailyjobposting.xyz":[16],"dailymotion.com":[80],"dankmemer.lol":[81],"danseisama.com":[7],"daotekno.com":[32],"dareda.net":[7],"dartsstream.me":[52],"dcode.fr":[6],"de-sexy-tube.ru":[82],"digital-thread.com":[7],"dinamalar.com":[83],"dl-protect.link":[1],"dl.apkmoddone.com":[84],"dl4all.online":[46],"dlhd.*":[4,1],"dmhy.b168.net":[6],"donghua-ar.me":[13],"dr-farfar.com":[2],"dramabeans.com":[7],"dramaflix.cc":[14],"dvdporngay.com":[2],"dziennik.pl":[7,43],"economictimes.com":[43],"economictimes.indiatimes.com":[85],"eductin.com":[2],"elahmad.org":[86],"elamigos-games.net":[87],"elamigosedition.com":[6],"elamigosgames.net":[88],"elamigosgames.org":[87],"elamigosgamez.com":[89],"elamigosweb.com":[88],"elamigosweb.net":[88],"elaoffcial.com":[90],"emailnator.com":[24],"embedsports.*":[1],"emturbovid.com":[91],"endless-live.cz":[92],"epic.hellosports.live":[14],"eporner.com":[93],"eromanga-show.com":[94],"escapegames24.com":[95],"etnews.com":[43],"eurointegration.com.ua":[7,43],"eurotruck2.com.br":[6],"evribiont.ru":[14],"ewybory.eu":[96],"examword.com":[97],"exawarosu.net":[7],"exe-links.com":[87],"exeygo.com":[87],"expres.cz":[20],"exsites.pl":[23],"eztv.re":[1],"f16px.com":[5],"f1livegp.me":[1],"f75s.com":[5],"f7hyg4q.org":[5],"fakt.pl":[35],"falixnodes.net":[98],"fantacalcio.it":[99],"fapgoat.com":[57],"fareeqx.com":[100],"fc.lc":[6],"fc2ppv.*":[3],"fc2ppv.me":[3],"fc2ppv.stream":[3],"ff14net.2chblog.jp":[7],"fgochaldeas.com":[7],"fhjabs.com":[30],"fifaultimateteam.it":[101],"fikfok.net":[3],"fileditchfiles.me":[102],"fileone.tv":[103],"filmi123.club":[1],"financefernly.com":[16],"findjav.com":[91],"flatpanelshd.com":[7,43],"fllbeachcam.com":[33],"flycutlink.com":[23],"fontyukle.net":[24],"foodtechnos.in":[82],"footybite.to":[1],"forgee.xyz":[46],"forsal.pl":[7,43],"forums.catholic.com":[104],"fotor.com":[105],"fourfourtwo.co.kr":[7,43],"fpgvjbo5k8c8rd.org":[5],"freckledine.net":[1],"free-sms-receive.com":[106],"freebinchecker.com":[107],"freecoursesite.com":[108],"freecoursesites.com":[2],"freecourseweb.com":[109],"freegames.com":[110],"freegogpcgames.com":[2],"freemcserver.net":[111],"freemodels.pro":[112],"freepornsex.net":[2],"freethesaurus.com":[113],"freewebcart.com":[2,28],"friv.com":[114],"fstream365.com":[4],"ftlauderdalebeachcam.com":[33],"ftlauderdalewebcam.com":[33],"fullvideosporn.com":[115],"futemax.app":[1],"fyxxr.to":[57],"g8w90qhngo.com":[30],"game3rb.com":[1],"gameflare.cam":[46],"gamehub.cam":[46],"gameland.click":[46],"gamesera.online":[46],"gamesmain.xyz":[82],"gamevault.cam":[46],"gamingweb.xyz":[116],"gaqghe.com":[30],"gasobni.com":[30],"gazetaprawna.pl":[117,43],"gearingcommander.com":[118],"general24news.in":[27],"gezegenforum.com":[2],"gigacourse.com":[2],"gloria.hr":[43],"gmanga.me":[4,119],"gobsao8u.com":[30],"gofile.download":[3],"golfstreams.me":[52],"golog.jp":[7],"goonchan.org":[24],"goqbiqgfas.com":[30],"graphicux.com":[26],"gsmfile2025.blogspot.com":[120],"gsmturkey.net":[6],"gulftech.live":[46],"gupload.*":[16],"h-game18.xyz":[121],"haafedk2.com":[122],"haafedkgsm.com":[122],"hadoantv.com":[6],"hanimehentai.tv":[91],"harimanga.com":[4],"harmash.com":[123],"hawsa.site":[46],"haxmaps.com":[124],"hdtoday.tv":[4],"heartlife-matome.com":[7],"hegra.cam":[46],"hegry.site":[46],"hentai-manga.org":[3],"hentai-one.com":[94],"hentai-sub.com":[3],"hentai4f.com":[3],"hentaiasmr.moe":[125],"hentaicovid.com":[3],"hentaicovid.org":[3],"hentaicovid.vip":[3],"hentaihaven.com":[126],"hentaipaw.com":[94],"hentaitoon.tv":[127],"hentaixnx.com":[3],"herzporno.net":[128],"heureka.cz":[43],"hindustantimes.com":[129],"hitsports.pro":[4],"hokej.net":[130],"hollywoodmask.com":[131],"holymanga.net":[4],"honyaku-channel.net":[7],"howtechismade.com":[0],"hoyme.jp":[43],"html5.gamemonetize.co":[132],"htmlgames.website":[27],"htnovo.net":[133],"iconmonstr.com":[2,6],"idlixku.com":[134],"idnes.cz":[20],"idol69.net":[3],"idyllic.app":[135],"igeeksblog.com":[28],"igg-games.co":[136],"igg-games.com":[136],"igrit.pl":[137],"ikarishintou.com":[7],"imena-znachenie.ru":[138],"imihu.net":[7],"index.hr":[134],"indexsubtitle.cc":[139],"indiatimes.com":[43],"infor.pl":[7],"inipulsa.my.id":[19],"insidertracking.com":[140],"inutomo11.com":[7],"inven.co.kr":[7,43],"investing.com":[141],"ipabox.net":[142],"ipalibrary.me":[142],"iphonechecker.herokuapp.com":[143],"iptvpulse.top":[144],"iqmastered.com":[27],"issuya.com":[7,43],"it-sharks.com":[145],"itainews.com":[7,43],"itopmusic.com":[4],"iusm.co.kr":[7],"izarc.org":[146],"j2team.dev":[142],"jagledam.com":[147],"javball.com":[3],"javbee.*":[3],"javcl.com":[148],"javggvideo.xyz":[91],"javmoon.me":[149],"javsunday.com":[3],"javtele.net":[3],"javtele.org":[3],"jeja.pl":[121],"jin115.com":[43],"jisaka.com":[7],"jobjankari.online":[27],"joyarcade.cam":[46],"jsfiddle.net":[150],"jugomobile.com":[0],"juneauharborwebcam.com":[33],"jyoseisama.com":[7],"ka3boly.site":[46],"kalosha.site":[46],"karanpc.com":[2],"keywestharborwebcam.com":[33],"kick4ss.com":[4],"kickass.love":[4],"kickass.ws":[4],"kijoden.com":[7],"kijolariat.net":[7],"kijyokatu.com":[7],"kijyomita.com":[7],"kin8-av.com":[3],"kirarafan.com":[7],"kissanime.nz":[4],"kissjav.*":[31],"kitimama-matome.net":[7],"kitizawa.com":[7],"kittycatcam.com":[33],"klmanga.*":[4],"kodibeginner.com":[151],"komputerswiat.pl":[35],"koreanbj.club":[152],"kotaro269.com":[7],"kr-av.com":[3],"kreskowki.tv":[153],"kreuzwortraetsel.de":[43],"krosno112.pl":[76],"kursjs.pl":[154],"kyousoku.net":[7],"lamire.jp":[43],"legendei.net":[1],"letemsvetemapplem.eu":[63],"lightningquest.net":[155],"lightnovelpub.com":[156,157],"lightnovelpub.vip":[156,157],"lightnovelspot.com":[156,157],"lilymanga.net":[158],"lineup11.net":[13],"lite.liiingo.com":[50],"live-cycling-tiz.stream":[78],"livedoor.blog":[7],"liveon.sx":[1],"livesport24.net":[1],"lnk.news":[159],"loadout.tf":[160],"lonefun.com":[129],"lpg-forum.pl":[161],"luckystudio4u.com":[101],"ludicer.it":[162],"luluvdo.com":[147],"luluvdoo.com":[147],"maftou7.site":[46],"magesy.blog":[2,6,163],"magesy.pro":[2],"mahobeachcam.com":[33],"mailgen.biz":[164],"mal3oub.site":[46],"manga1000.*":[4],"mangareader.to":[4],"mar3a.site":[46],"marcmello.site":[46],"marinetraffic.live":[89],"marshoush.site":[46],"maskinbladet.dk":[165],"mastaba.site":[46],"matomeblade.com":[7],"mature-tube.sexy":[166],"media.cms.markiza.sk":[167],"medonet.pl":[35],"mega4upload.com":[1],"mega4upload.net":[168],"megadrive-emulator.com":[169],"megawypas.com":[6],"meguminovel.com":[10],"mhn.quest":[170],"miamiairportcam.com":[33],"miasto.in":[122],"miastorumia.pl":[171],"microsip.org":[172],"migration.cam":[46],"milfnut.com":[173],"minorpatch.com":[174],"missyusa.com":[7,43],"mjakmalopolska.pl":[76],"mlbstream.me":[52],"mobilkulup.com":[6],"mod1s.com":[175],"moddroid.com":[4],"modhub.us":[43],"mojomojo-licarca.com":[7],"monafes.site":[46],"monna2.top":[176],"morganhillwebcam.com":[33],"moshakes.site":[46],"motherless.xxx":[177],"motogpstream.me":[52],"motscroises.fr":[43],"moviebaztv.com":[2],"moviekhhd.biz":[178],"movies123.pk":[4],"mp3pro.xyz":[179],"msdos-games.com":[146],"muhager.site":[46],"muratordom.pl":[180],"muztext.com":[181],"mydaily.co.kr":[7,43],"myfxbook.com":[182],"myhentaicomics.com":[183],"mylink.vc":[184],"mynet.com":[43],"myqqjd.com":[2],"mysexgamer.com":[185],"nandemo-uketori.com":[7],"natomanga.com":[186],"nbastream.nu":[52],"needrom.com":[187],"net11.cc":[188],"netcine.*":[4],"netfuck.net":[26],"newatlas.com":[189],"news-buzz1.com":[7],"newsbeast.gr":[190],"njwildlifecam.com":[33],"noctua.paris":[191],"noizz.pl":[35],"nokaria.com":[192],"notateslaapp.com":[193],"notebookcheck-cn.com":[63],"notebookcheck-hu.com":[63],"notebookcheck-ru.com":[63],"notebookcheck-tr.com":[63],"notebookcheck.biz":[63],"notebookcheck.com":[63],"notebookcheck.info":[63],"notebookcheck.it":[63],"notebookcheck.net":[63],"notebookcheck.nl":[63],"notebookcheck.org":[63],"notebookcheck.pl":[63],"notebookcheck.se":[63],"nowinypolnocne.pl":[76],"npb-news.com":[7],"nulleb.com":[2],"nullforums.net":[194],"numbeo.com":[24],"nurparatodos.com.ar":[2],"nxxn.live":[195],"nyharborwebcam.com":[33],"odleglosci.pl":[196],"ofre15.online":[46],"ofreok.online":[46],"okfirenze.com":[197],"olacast.live":[1],"olympustaff.com":[100],"on4t.com":[122],"onehack.us":[6],"onet.pl":[35],"onihimechan.com":[7],"online-downloader.com":[198],"onlinegdb.com":[7,43],"opentibiaserver.com":[88],"order-order.com":[199],"oromoyo.ai":[200],"orusoku.com":[7],"outdoormatome.com":[7],"owlzo.com":[201],"palabr.as":[43],"palcurr.com":[50],"palmbeachinletwebcam.com":[33],"panuvideo.com":[195],"paradiseislandcam.com":[33],"parstv24.com":[2],"pasazer.com":[202],"pdfaid.com":[23],"pelismart.com":[4],"perchance.org":[203],"perelki.net":[204],"perverzija.com":[23],"pervtube.net":[23],"pervyi-tv.online":[205],"petitfute.com":[43],"phuongtrinhhoahoc.com":[206],"pianetafanta.it":[207],"picrew.me":[43],"picros.com":[50],"pig69.*":[3],"pig69.com":[3],"pig69.vip":[3],"pinterest.*":[208],"pisupisu.pl":[102],"pkfnpo.ru":[6],"plagiarismdetector.net":[209],"play.iporngay.com":[210],"playareaz.com":[60],"playarena.cam":[46],"player.pl":[211],"playertv.net":[1],"plejada.pl":[35],"pobieramy24.xyz":[23],"polskawliczbach.pl":[212],"pompanobeachcam.com":[33],"pormo.xyz":[195],"porn-pig.com":[3],"porn4f.org":[3],"porn4fans.com":[57],"porn4fans.me":[57],"porndoe.com":[213],"porndrake.com":[214],"pornhex.com":[215],"pornhub-sexfilme.net":[128,216],"pornhub.com":[217],"pornhub.net":[217],"pornhub.org":[217],"porno-tour.vip":[218],"porno24.to":[57],"pornobit.mobi":[218],"pornojenny.net":[128,216],"pornoleon.com":[128,216],"pornvideotop.com":[219],"pornxs.com":[82],"port.hu":[220],"portbermudawebcam.com":[33],"portcanaveralwebcam.com":[33],"portevergladeswebcam.com":[33],"portmiamiwebcam.com":[33],"portnassauwebcam.com":[33],"portnywebcam.com":[33],"portstmaartenwebcam.com":[33],"porttampawebcam.com":[33],"postimees.ee":[21],"prajwaldesai.com":[10],"pravda.com.ua":[7,43],"pressian.com":[43],"procinehub.com":[27],"prog.co.il":[221],"projectfreetv.mx":[4],"przegladpiaseczynski.pl":[76],"przegladsportowy.pl":[35],"przewodnik.tv":[0],"purepc.pl":[222],"pussyspace.com":[223],"pussyspace.net":[223],"q8y5z.com":[5],"qrcodemonkey.net":[224],"qrmenus.io":[50],"qtws.uuss.uk":[8],"quizack.com":[225],"radiotczew.pl":[76],"rainmail.xyz":[164],"raportwarszawski.pl":[76],"razzball.com":[189],"receivesms.co":[78],"receivesms.org":[78],"redketchup.io":[226],"redtub.live":[195],"regenzi.site":[46],"relampagomovies.com":[227],"repackov.com":[4],"reportera.co.kr":[7,43],"resulthubdtu.com":[121,122],"retrovault.ch":[228],"reuters.com":[229],"reviewhub.vip":[46],"reviewpalace.net":[46],"rimworldbase.com":[230],"ritsatv.ru":[231],"route-one.net":[10],"routech.ro":[2],"rugbystreams.me":[52],"rupertisdivingintoocean.com":[5],"rustorka.com":[232,233,234],"s-nr.dk":[19],"s-porn.com":[3],"safary.site":[46],"safeku.com":[6],"satkurier.pl":[235],"sawbank.com":[10],"sazwe.com":[227],"scat.gold":[2],"schaken-mods.com":[236],"seegames.xyz":[1],"seriezloaded.com.ng":[237],"serverssh.net":[238],"sextvx.com":[239],"sexwebseries.com":[195],"shabory.site":[46],"shallal.site":[46],"shamra.sy":[23],"shentai-anime.com":[3],"shorterall.com":[102],"shortx.net":[6],"shrib.com":[240],"shrtslug.biz":[16],"simpmusic.org":[32],"sitemini.io.vn":[241,242],"skyblewx.com":[243],"skym3u.top":[144],"smallseo.tools":[244],"smart.siendu.com":[245],"smgplaza.com":[2],"sms24.info":[246],"sms24.me":[246],"snopes.com":[247],"socceronline.me":[1,52],"sounddrain.net":[248],"souq-design.com":[2],"spankbang.com":[249],"sport-tv-guide.live":[250],"sportanalytic.com":[7],"sports-stream.*":[1],"sportsonline.*":[1],"sportsrec.com":[7,43],"sportsseoul.com":[43],"squallchannel.com":[7],"sshconect.com.br":[6],"starcima.com":[251],"stbturbo.xyz":[91,252],"stfly.biz":[16],"storage.googleapiscdn.com":[18],"stream.googleapiscdn.com":[18],"stream4free.tv":[6],"streameast.*":[122],"streamz.*":[6],"streamzz.*":[6],"strikeout.*":[1],"strip2.*":[253],"stvincenttimes.com":[10],"sugbaioug.com":[30],"sukattojapan.com":[7],"sumaburayasan.com":[7],"svapo.it":[254],"sweetie-fox.com":[3],"sxmislandcam.com":[33],"taxguru.in":[7,43],"tech-story.net":[2],"techably.com":[78],"techclips.net":[1],"techhelpbd.com":[255],"techland.live":[46],"technons.com":[16],"techplanet.cam":[46],"techrifle.com":[10],"techsmoon.com":[2],"techtutorialshub.com":[144],"techybuff.com":[48],"techyorker.com":[256],"telefullenvivo.com":[6],"telewizjagorzow.pl":[76],"temi.pl":[2],"tempinbox.xyz":[164],"tempumail.com":[257],"tennisstreams.me":[1,52],"teracourses.com":[145],"testserver.pro":[258],"text-compare.com":[7,43],"the-crossword-solver.com":[7],"thedaddy.*":[1],"theeburgerdude.com":[259],"thefreedictionary.com":[113],"thehouseofportable.com":[260],"thelayoff.com":[261],"theportugalnews.com":[262],"thesaurus.net":[263],"theshedend.com":[102],"thestar.co.uk":[7],"theverge.com":[63],"thewatchcartoononline.tv":[264],"thothd.*":[57],"thothd.com":[57],"tiodonghua.com":[2],"tipranks.com":[265],"tiz-cycling.tv":[78],"tools.halpas.com":[238],"topcartoons.tv":[4],"topsporter.net":[2],"torrentmac.net":[2],"tournguide.com":[16],"tportal.hr":[7,43],"trailerhg.xyz":[91],"traingon.top":[147],"transinfo.pl":[266],"true-tech.net":[10],"truyenqq.com.vn":[267],"tubsxxx.com":[82],"turbocloud.xyz":[91],"turboplayers.xyz":[91],"turbovid.vip":[91],"turbovidhls.com":[91],"turtleviplay.xyz":[91],"tutflix.org":[268],"tvn24.pl":[211],"tvnet.lv":[21],"tvonline123.com":[23],"tvply.me":[52],"tvswietokrzyska.pl":[76],"tvtropes.org":[269],"tweaksforgeeks.com":[7,43],"tz.de":[189],"ufcstream.me":[52],"uindex.org":[270],"unbiasedsenseevent.com":[1],"uniquestream.net":[271],"universanime.co":[4],"up-4ever.net":[1],"upbolt.to":[272],"uploadcloud.pro":[273],"ups2up.fun":[274],"uptopacks.com":[275],"urdutimesdaily.com":[102],"uuss.uk":[8],"uvnc.com":[6],"uwatchfree.*":[1],"uyduportal.net":[6],"vector-eps.com":[276],"vectr.com":[277],"verkaufsoffener-sonntag.com":[43],"vidara.so":[30],"vidara.to":[30],"vidarae.live":[30],"vidavaca.cc":[30],"vidbox.*":[134],"vidbox.vc":[134],"vidchampions.com":[30],"vidembed.*":[1],"videogamemods.com":[7,43],"viderea.site":[30],"vidmatrixa.com":[30],"vidmoly.to":[278],"vidnest.fun":[279],"vidnest.io":[280,279],"vidnest.live":[279],"vidwara.*":[30],"vidwara.cc":[30],"vidwara.fit":[30],"vijaysolution.com":[0],"vindaz.shop":[30],"vindecoder.pl":[281],"vip1s.top":[241,242],"vipbox.*":[1],"vipboxtv.*":[1],"vipleague.*":[1],"vipleague.lc":[52],"vipnews.jp":[7],"viralxxxporn.com":[57],"vnjpclub.com":[232],"vod.pl":[35,211],"vorek.pl":[23],"vplink.in":[82],"vtubernews.jp":[7],"vvaassjjav.xyz":[30],"w3resource.com":[78],"walftech.com":[32],"warszawa.in":[171],"watarukiti.com":[7],"watchanimesub.net":[264],"watchcartoononline.bz":[4],"watchseries.*":[1],"wco.tv":[264],"wcoanimedub.tv":[264],"wcoanimesub.tv":[264],"wcoforever.com":[264],"wcoforever.net":[264],"wcoforever.tv":[264],"wcostream.com":[264],"wcostream.net":[264],"wcostream.org":[264],"weadown.com":[2],"weakstreams.com":[282],"webcamera.pl":[283],"webcreator-journal.com":[238],"webdesignledger.com":[63],"webgradee.com":[23],"webnovelpub.com":[156,157],"webseriessex.com":[195],"wfmz.com":[7,43],"why-tech.it":[284],"wifi4games.com":[52],"windowslite.net":[2],"winfuture.de":[7,43],"wispbyte.com":[13],"word-grabber.com":[43],"worldhistory.org":[7],"wort-suchen.de":[43],"wowmail.app":[19],"woxikon.de":[43],"www-daftarharga.blogspot.com":[6],"wykop.pl":[285,63],"xca.cymru":[30],"xcamcovid.com":[3],"xfreehd.com":[286],"xn--deepinenespaol-1nb.org":[158,101],"xnxx-sex-videos.com":[287],"xnxx-sexfilme.com":[288],"xoxocomic.com":[289],"xsexvideos.pro":[166],"xszav2.com":[290],"xtv.cz":[291],"xup.in":[6,292],"xxpics.org":[3],"xxvideoss.net":[293],"xxx18.uno":[294],"y2mate.com":[4],"yad.com":[110],"yespornpleasexxx.com":[295],"yiv.com":[110],"yoima.hatenadiary.com":[6],"yoima2.hatenablog.com":[6],"yorkshirepost.co.uk":[7],"youmath.it":[296],"yt2save.com":[162],"yts.*":[1],"yts.lt":[1],"zamkomania.pl":[297],"zawszepomorze.pl":[76],"zeroupload.com":[6],"zlotascena.pl":[298]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["siteAccessPopup()"],["sadbl"],["/showModal\\(\\)|chooseAction\\(\\)/"],["loadModalBtn"],["[$."],["readyWait"],["/\\.displayMessage[\\s\\S]*?\\.nextFunction\\(\\)/"],["error-report.com"],["localStorage"],["-register"],["placebo"],["/siteAccessNotification|AdBlockDetector/"],["AdBlocker"],["offsetHeight===0"],["offsetHeight"],["/open-modal|AdscoreInit/"],["detect"],["/getComputedStyle|isBlocked|blockAccess/"],["onDetect"],["Ad Blocker Detected"],["checkCookie(++"],["adblockNotif"],["show"],[".offsetHeight"],["adsbygoogle"],["xdBlockEnabled","100"],["css_class.show"],["fakeAd"],["placebo.height"],["adsShown"],["document.getElementsByTagName"],["/\\.offsetHeight === 0|AdBlock|location\\.reload\\(\\)/"],["window.getComputedStyle"],["contentCheck"],["adsbygoogle.loaded"],["/document\\.body\\.getAttribute\\(\"abp\"/"],["alert","200"],["adblockDetected"],["modal_for_pages_"],["verifyBlocker"],["l.apply","10000"],["show","10*1000"],["innerHTML"],["/document\\.querySelectorAll[\\s\\S]*?\\.remove\\(\\)[\\s\\S]*?alert/"],["isAdsBlock","5000"],[".offsetWidth||\"none\"==="],["/new Request[\\s\\S]*?Promise\\.all[\\s\\S]*?\\.status|function _0x|\\.onerror|\\.style\\.display|=== .none./"],["Looking to Invest Money Online?"],["baitElementDetector"],[".offsetHeight&&0!=="],["ad_blocker_detector_modal"],["adCheck"],["/\\!window\\[[\\s\\S]*?String\\.fromCharCode[\\s\\S]*?document\\.createElement\\(\"script\"\\)/"],[";return!_0x"],["].innerHTML"],["checkStopBlock"],[".css('display','block');"],[".style.visibility","2000"],["(\"\",!1)","100"],["('body').css('overflow'"],["/AdBlock/i"],["adblocktag"],["/children\\('ins'\\)|Adblock|adsbygoogle/"],["/\\(\\)=>{.\\|\\|.\\|\\|\\(.=!0/"],["??"],["0===o.offsetLeft&&0===o.offsetTop"],[".height() == 0"],["checkPageIntegrity()"],["location.href","5000"],["ad.offsetHeight"],["#myModalwel"],["Adblocker Detected"],["/OfferwallSessionTracker|showContentGate|advertise/"],["so5t8U8"],["displayMsg()"],["let _"],["/\\.offsetHeight\\s*===\\s*0/"],["show()"],["ins.adsbygoogle"],["adbl"],["adBlockerDetection"],["nads"],["window.location.href"],[":visible"],["?window[_0x"],["/nltrShow30minFlag|js_primetargeting_popup/"],["/\\.display===\"none\"|BlockAdBlock/"],["checkAdblockUser"],["checkAdblock"],["/adblock/i"],["clientHeight"],["window.open"],["Adblocker"],["/click[\\s\\S]*?window.location.replace/"],["/[a-z]\\(!0\\)/","800"],["ads","2000"],["blocked"],["data-ad-status"],["&=~("],["isAdBlockEnabled"],["testAd"],["/fetch[\\s\\S]*?\\.append[\\s\\S]*?jQuery|ai_|ad_banner/"],["adblock"],["J3M"],["innerHTML.replace"],["t.hasAdBlock"],["adb-mask","1000"],["adsBlocked"],["()=>this.display()"],["body.className+="],["moneyDetect"],["","5000"],["{ [native code] }","600"],["warn"],["Visibility"],["/initPops|popLite|popunder/"],["location.replace("],[".display||\"hidden\"==="],["fnMaskAdBlock"],["smartOverlay"],["getComputedStyle","250"],["adBlockDetected"],[".offsetHeight === 0"],["#ads_alert"],["log_abb_tests"],["referrerPolicy"],["shouldShow"],["container.remove"],["/loadMomoVip|loadExo|includeSpecial/"],["checkAdBlocker"],["/#AdB|AdBlock/"],["adsBlockPopup"],["MobileInGameGames"],["baitElement.offsetHeight"],["getComputedStyle"],["[native code]","100"],["/divAds|_0x[\\s\\S]*?getElementsByTagName/"],["top_banner_"],["блокировщик"],["/-0x|window\\.__/"],["no_ad","15000"],["===window.getComputedStyle("],["afterRedirectUrl"],["\"hidden\"===r.visibility"],["pagead2.googlesyndication.com"],["adBlockerModal"],["window.getComputedStyle("],["bait"],["blockads"],["/debugger|UserCustomPop/"],["typeof ethicalads"],["ai_adb_detected"],["delayed-ad"],["ad.offsetHeight === 0"],["wstretne-reklamy"],["runAdblockCheck"],["/abchecker|AdBlock/"],["/(?:function)?\\(\\)(?:=>)?\\{(?:(?!.*(add|remove)Class).*)\\(.*\"(?:(?!show|visible).*)\"\\)\\}/"],["/navigator\\.userAgent[\\s\\S]*?fetch[\\s\\S]*?catch/"],["redirectPage"],["htmlAd.getBoundingClientRect"],["$('#overlay').fadeIn"],["document.body.innerHTML"],["keepChecking"],["enable_ad_block_detector"],["/doCheck\\(.,.\\)/"],["/window\\.location\\.href = (\"\\/sell\\.php\"|popURL)/"],["banner_ad"],["st.bait"],["/document\\[_0x|window\\.getComputedStyle\\(bite\\)/"],["/monster-home|ad/"],["/adblock|\\.offsetHeight\\s*===\\s*0\\s*\\|\\|/"],["link.onload","100"],["/image_block animation-run|enableOnSpecificAdblockTraffic/"],["canPopup"],["adsPost"],["/tick/"],["WebAssembly"],["ads/Ads"],["location.assign","500"],["/offsetWidth[\\s\\S]*?sponsored[\\s\\S]*?\\.parentNode\\.removeChild/"],["reachGoal"],["0===!this.#ns()"],["data-revive-zoneid"],["//in-page-push."],["window.location.href = \"/out.php\""],["this.ast"],["/adsbygoogle|\\.offsetHeight&&0!=|\\.innerHTML=[\\s\\S]*?(Adblock|advertisement)/"],["/\\.removeClass/","5000"],["[native code]","500"],["adsbox"],["/\\.offsetHeight === 0|try \\{ fetch/"],["detect(function"],["/adthrive|blockedAds|books/"],["show","0*1000"],[".clientHeight"],["mka_od_06_t"],["#rbm_block_active"],["windowOpen"],["fetchBad"],["await","5000"],["getComputedStyle("],["_checker()"],["adIframesExist"],["aderror_new"],["?.clientHeight"],["adsbygoogle iframe"],[".offsetParent||0==="],["/.\\(Array\\.from\\(document\\.querySelectorAll\\(.\\)\\)\\.some\\(.=>.\\(.\\)&&!.\\(.\\)\\)\\)\\}|.\\(Array\\.from\\(document\\.querySelectorAll\\(.\\)\\)\\.some\\(.=>.*checkVisibility/"],["isAdBlockActive"],["hasPopupBlocker"],["loadAdvertScript"],["\"none\"===window.getComputedStyle"],["location.href","500"],["loadExo"],["Adblock"],["chatina"],["\\x41\\x64\\x62\\x6c\\x6f\\x63\\x6b\\x20\\x66\\x6f\\x72\\x20\\x70\\x6f\\x72\\x6e\\x68\\x75\\x62"],["innerText","2000"],["location.href"],["/\\.offsetHeight === 0[\\s\\S]*?\\.appendChild[\\s\\S]*?document\\.body\\.style/"],["adView"],["ubfix2()"],["tick","1000"],["#ad_blocker_detector"],["blocker"],["/googletag\\.pubads|\\/PreBid\\.js/"],["nextFunction"],["aclibLoaded"],[".call(null)","10"],["hasAdblock()"],["checkAds"],["detectAdBlock"],[";console["],["tick"],["/\\.offsetHeight === 0|blocked|detected/"],["adblockdetector_"],["offsetHeight === 0"],["/offsetParent[\\s\\S]*?defaultView\\.getComputedStyle[\\s\\S]*?currentStyle\\.display\\)=='none'/"],["window.location.href=link"],["adblock","6000"],["=document[","1999"],["=document[","2000"],["getComputedStyle","500"],["testAd.offsetHeight === 0"],["/ad ?block/i"],["/ADBLOCK|window\\.\\$ado|showAdblock/"],["=","100"],[".clientHeight<=0"],["window.location=page_url"],["bb","150"],["t.offsetParent"],["/handleException[\\s\\S]*?WebAssembly/"],["mobiads"],["/window\\.location[\\s\\S]*?\\/adb\\//"],["/disable adblocker|\\(alert\\(_0x/"],["magnificPopup"],["Ad Blocker"],[".ayayay"],["bait.offsetHeight"],["openInNewTab"],["AdBlockers"],["has-sliding-banner"],["loader.min.js"],["AdBlock"],["ad_blocker"],["/adblockFunc|hasChildNodes\\(\\)/"],["popup()"],["/\\$\\('.*show/"],["/googletagmanager|offsetHeight/"],["window.open(url,"],[".offsetHeight===0||"],["handleClick"],[".offsetHeight == 0"],["justDetectAdblock"],["baitElements"],[".adsbygoogle"],["showAdBlockDialog"],["=document['createElement']"],["window.location.replace","100"],["bait.remove"],["data-adsbygoogle-status"],["atob(e)."],["hasAdblockCallback"],["eb-fadeIn","0"],["/setBlockAlert|getBoundingClientRect\\(\\)\\.height<|config\\/setIsAB/"],["/\\.innerHTML|illegal/"],["/out.php"],["appendChild"],["||\"none\"===window.getComputedStyle"],["$(\"body\").html"],["pgblck"],["wrapfabtest"],["_0x"],["window[a0b('0x"],["/,position:[\\s\\S]*?setTimeout/"],["is_adblock"],["advert"],["siteAccess"]];
const run = function preventSetTimeout(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function preventSetTimeout(source, matchCallback, matchDelay) {
    var shouldLog = typeof matchCallback === "undefined" && typeof matchDelay === "undefined";
    var handlerWrapper = function handlerWrapper(target, thisArg, args) {
      var callback = args[0];
      var delay = args[1];
      var shouldPrevent = false;
      if (shouldLog) {
        hit(source);
        logMessage(source, `setTimeout(${callbackToString(callback)}, ${delay})`, true);
      } else {
        shouldPrevent = isPreventionNeeded({
          callback: callback,
          delay: delay,
          matchCallback: matchCallback,
          matchDelay: matchDelay
        });
      }
      if (shouldPrevent) {
        hit(source);
        args[0] = noopFunc;
      }
      return target.apply(thisArg, args);
    };
    var setTimeoutHandler = {
      apply: handlerWrapper
    };
    window.setTimeout = new Proxy(window.setTimeout, setTimeoutHandler);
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
  function isPreventionNeeded(a) {
    var {callback: e, delay: t, matchCallback: l, matchDelay: r} = a;
    if (!isValidCallback(e)) return false;
    if (!isValidMatchStr(l) || r && !isValidMatchNumber(r)) return false;
    var {isInvertedMatch: c, matchRegexp: i} = parseMatchArg(l), {isInvertedDelayMatch: n, delayMatch: s, delayMinMatch: d, delayMaxMatch: h, isDelayRange: M} = parseDelayArg(r), y = parseRawDelay(t), v = callbackToString(e);
    return M || null !== s ? l ? i.test(v) !== c && isPreventDelayMatched(M, d, h, s, n, y) : isPreventDelayMatched(M, d, h, s, n, y) : i.test(v) !== c;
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
  function parseDelayArg(a) {
    var l = null == a ? void 0 : a.startsWith("!"), e = l ? a.slice(1) : a, n = e ? e.indexOf("-") : -1;
    if (-1 !== n) {
      var t = e.slice(0, n), i = e.slice(n + 1), s = "" === t ? null : parseFloat(t), M = "" === i ? null : parseFloat(i), u = "" === t || null !== s && !nativeIsNaN(s), c = "" === i || null !== M && !nativeIsNaN(M);
      return u && c && (null !== s || null !== M) ? {
        isInvertedDelayMatch: l,
        delayMatch: null,
        delayMinMatch: s,
        delayMaxMatch: M,
        isDelayRange: true
      } : {
        isInvertedDelayMatch: l,
        delayMatch: null,
        delayMinMatch: null,
        delayMaxMatch: null,
        isDelayRange: true
      };
    }
    var r = parseInt(e, 10);
    return {
      isInvertedDelayMatch: l,
      delayMatch: nativeIsNaN(r) ? null : r,
      delayMinMatch: null,
      delayMaxMatch: null,
      isDelayRange: false
    };
  }
  function isPreventDelayMatched(l, n, u, e, t, r) {
    return l ? (null !== n || null !== u) && "number" == typeof r && ((null === n || r >= n) && (null === u || r <= u)) !== t : null === e || r === e !== t;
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
  function nativeIsNaN(N) {
    return (Number.isNaN || window.isNaN)(N);
  }
  function isValidCallback(n) {
    return "function" == typeof n || "string" == typeof n;
  }
  function callbackToString(t) {
    if ("function" == typeof t) return Function.prototype.toString.call(t);
    try {
      return String(t);
    } catch (n) {
      return Object.prototype.toString.call(t);
    }
  }
  function isValidMatchStr(t) {
    var i = t;
    return null != t && t.startsWith("!") && (i = t.slice(1)), isValidStrPattern(i);
  }
  function isValidStrPattern(t) {
    try {
      return toRegExp(t), !0;
    } catch (t) {
      return false;
    }
  }
  function nativeIsFinite(i) {
    return (Number.isFinite || window.isFinite)(i);
  }
  function isValidMatchNumber(a) {
    var e = a;
    null != a && a.startsWith("!") && (e = a.slice(1));
    var i = e.indexOf("-");
    if (-1 !== i) {
      var t = e.slice(0, i), s = e.slice(i + 1), n = "" === t || !nativeIsNaN(parseFloat(t)) && nativeIsFinite(parseFloat(t)), r = "" === s || !nativeIsNaN(parseFloat(s)) && nativeIsFinite(parseFloat(s));
      return !(!n || !r || "" === t && "" === s);
    }
    var l = parseFloat(e);
    return !nativeIsNaN(l) && nativeIsFinite(l);
  }
  function parseRawDelay(a) {
    var e = Math.floor(parseInt(a, 10));
    return "number" != typeof e || nativeIsNaN(e) ? a : e;
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    preventSetTimeout.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "prevent-setTimeout", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
