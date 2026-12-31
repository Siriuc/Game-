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
const numbers = pickRules({"hosts":{"037jav.com":[0],"123-movies.*":[0],"123animes.*":[1],"123mkv.*":[2],"123movies-hd.online":[0],"123moviesg.com":[0],"123movieshd.*":[0],"123movieshub.*":[0],"123moviesprime.com":[0],"123watchmovies.*":[0],"1337x.*":[3],"13idei.ru":[4],"141jav.com":[0],"1qwebplay.xyz":[5],"1stream.top":[0],"1tamilmv.*":[0],"2ddl.it":[0],"300mbfilms.*":[0],"300mbplus.*":[0],"35volitantplimsoles5.com":[0],"3witcher.ru":[4],"4horlover.com":[0],"4kporn.xxx":[6],"560pmovie.com":[0],"6oszwqmr.xyz":[7],"7days.ru":[8],"7daystodiemods.com":[9],"7r6.com":[0],"9anime-hub.com":[5],"9anime.*":[0],"9anime.is":[10],"9xmovie.*":[0],"a2zapk.dev":[1],"abczdrowie.pl":[11,12],"acefile.co":[0],"adblockeronstape.me":[0],"adblockplustape.xyz":[0],"adblockstreamtape.*":[0],"adblockstrtape.link":[0],"adblockstrtech.link":[0],"adblocktape.*":[0],"adictosalatele.com":[0],"adshort.*":[13],"adslink.pw":[0],"adultcomixxx.com":[14],"advertisertape.com":[0],"adz7short.space":[0],"ahdafnews.blogspot.com":[0],"akwam.*":[2],"alau.kz":[15],"alexsports.site":[0],"allplayer.tk":[0],"almafhm.online":[16],"alphagames4u.com":[9],"alysse.dev":[9],"amateur8.com":[17],"amateurblog.tv":[0],"amgreatness.com":[18],"androidadult.com":[0,14],"androidonepro.com":[16],"androidpolice.com":[19],"anicosplay.net":[0],"anidl.org":[0],"anime-king.com":[0],"anime3rb.com":[5],"animeblkom.net":[0],"animeflv.ac":[5],"animeflv.net":[10],"animeheaven.pro":[20],"animepahe.*":[20],"animerigel.com":[0],"animesanka.*":[0],"animeshd.online":[2],"animeshouse.net":[0],"animesonehd.xyz":[0],"animestotais.xyz":[0],"animeunity.so":[5],"animeuniverse.it":[0],"animeyt.es":[0],"anisima.ru":[4],"anitube.biz":[2],"anonymz.com":[0],"anroll.net":[0],"antecoxalbobbing1010.com":[0],"antiadtape.com":[0],"antirodinka.ru":[4],"anysex.com":[21],"aotonline.org":[0],"apkgep.com":[16],"apkmaza.net":[9],"apkmodvn.com":[22],"asd.homes":[5],"asd.ink":[5],"asd.pics":[5],"ask4movie.*":[0],"ask4movie.co":[13],"askim-bg.com":[0],"atlaq.com":[23],"autocentrum.pl":[11,24],"autokult.pl":[11,12,24],"avitter.net":[9],"azel.info":[25],"azku.ru":[4],"bacakomik.co":[2],"backfirstwo.com":[0],"bagas31.info":[2],"bajarjuegospcgratis.com":[0],"balkanportal.net":[0],"balkanteka.net":[0],"balkantelevizija.net":[0],"baragozik.ru":[4],"batoscan.net":[0],"bdix.app":[9],"be7alat.site":[26],"beforeitsnews.com":[18],"beincrypto.com":[27],"beinmatch.*":[0],"benchmark.pl":[11,12],"bestgirlsexy.com":[28],"bestjavs.com":[0],"bi-girl.net":[29],"bigkickass.*":[30],"bigtitslust.com":[17],"bitporno.*":[31],"blisseyhusband.in":[9],"bluedownload.*":[13],"bluemediadownload.*":[13],"bluemediafile.*":[13],"bluemediafiles.*":[13],"blurayufr.xyz":[0],"boredbat.com":[9],"bosejk.in":[16],"bouw.ru":[4],"brjunetka.ru":[4],"btcbunch.com":[32],"btdb.*":[33],"business-credits.cc":[0],"business-mortgage.info":[0],"business-mortgage.pw":[0],"c4ddownload.com":[9],"camgirls.casa":[0,34],"canna-power.to":[0],"canna.to":[0],"capo4play.com":[5],"capo6play.com":[5],"catfishes.ru":[4],"ccurl.net":[0],"cda-tv.pl":[0],"celebrity-leaks.net":[0],"cety.app":[35],"charexempire.com":[0],"chd4.com":[36],"cheapou.site":[26],"cine20k.blogspot.com":[0],"cineblog001.work":[5],"cinema-3d.xyz":[16,5],"cinema.cimatna.com":[0],"ckk.ai":[13],"claimlite.club":[0],"claimsatoshi.xyz":[37],"claimtrx.com":[37],"clik.pw":[0],"clip-sex.biz":[25],"clipwatching.*":[0],"cnpics.org":[38],"cnxx.me":[38],"coempregos.com.br":[5],"colady.ru":[4],"comohoy.com":[0],"computerbild.de":[39],"cookiewebplay.xyz":[5],"crackedresource.com":[9],"crackstreams.*":[0],"crazyporn.xxx":[6],"credits-loan.pw":[0],"crunchyscan.fr":[0],"cuevana3.fan":[0],"curvaweb.com":[0],"cutnet.net":[35],"cuttlinks.com":[35],"cuttty.com":[35],"cutyion.com":[35],"cutynow.com":[35],"cyamidpulverulence530.com":[0],"d-mod.ru":[4],"daddyhd.com":[0],"daddylive.*":[0],"daddylive3.com":[5],"daddylivehd.*":[0,40],"dafreeporn.com":[17],"dailycaptchawork.com":[16],"dash.hyzen-cloud.com":[41],"datawav.club":[0],"daughtertraining.com":[0],"ddbelchatow.pl":[42],"deepgoretube.site":[0],"dengeki-plusv2.xyz":[0],"directupload.net":[0],"diwis.ru":[4],"djbasskingg.com":[16],"dl4all.online":[26],"dlhd.*":[0,5,40],"dobreprogramy.pl":[11,12],"doctorrouter.ru":[9],"dom.wp.pl":[11],"domodi.pl":[11,12],"dood.la":[0],"dood.pm":[0],"dood.re":[0],"dood.so":[0],"dood.to":[0],"dood.watch":[0],"dood.wf":[0],"dood.ws":[0],"dood.yt":[0],"doods.pro":[0],"dooood.com":[0],"dooralei.ru":[4],"doramasonline.org":[5],"dorawatch.net":[5],"dotabuff.com":[43],"doujinnote.com":[9],"dovkembed.pw":[5],"downloadhub.*":[2],"downloadpirate.com":[13],"drakecomic.*":[36],"dramacool9.co":[2],"drycounty.com":[0],"dvdfullestrenos.com":[0],"dvdplay.*":[0],"dyvys.info":[15],"dziennik.pl":[42],"earnme.club":[9],"ebony8.com":[17],"ebookbb.in":[9],"ebooksyard.com":[9],"edealinfo.com":[38],"edwardarriveoften.com":[0],"ehinditimes.com":[16],"electro-torrent.pl":[0],"elektrikmen.com":[9],"embedtv.net":[5],"emxaw.com":[35],"enjoyhd.club":[0],"enjoyhd.xyz":[0],"eporner.com":[44],"erocosplay.org":[45],"ethnoboho.ru":[4],"europixhd.pro":[1],"everia.club":[0],"evernia.site":[35],"everydaytechvams.com":[16],"ewrc-results.com":[46],"exe-links.com":[35],"exe-urls.com":[35],"exnion.com":[35],"extrafreetv.com":[0],"facet.wp.pl":[11,12],"falixnodes.net":[47],"famasocial.site":[16],"fap-nation.com":[9],"fapptime.com":[0],"fastreams.*":[0],"fc2db.com":[0],"fcportables.com":[9],"femdom-joi.com":[0],"fibwatch.art":[48],"file-upload.com":[2],"filecatchers.com":[9],"filesdownloader.com":[0],"film.wp.pl":[12,24],"film1k.com":[0],"filma24.*":[0],"filmesonlinex.org":[0],"filmesonlinexhd.biz":[0],"filmi123.club":[0],"filmyfocus.com":[49],"finanse.wp.pl":[11],"findav.*":[0],"findporn.*":[0],"fireload.com":[0],"fishki.net":[50],"fitdynamos.com":[51],"fitnavigator.ru":[4],"fitness.wp.pl":[11],"flizmovies.*":[0],"fnjplay.xyz":[5],"footybite.to":[52],"forex-trnd.com":[0],"forgee.xyz":[26],"forsal.pl":[42],"fotoblogia.pl":[11],"freeomovie.to":[0],"freeporn8.com":[17],"freeproxy.io":[0],"freewebcart.com":[9],"frkn64modding.com":[29],"fsicomics.com":[0],"ftuapps.dev":[9],"ftuapps.io":[9],"gadii.in":[16],"gadzetomania.pl":[11],"gambarbogel.xyz":[0],"gameflare.cam":[26],"gamehub.cam":[26],"gameland.click":[26],"gamesera.online":[26],"gameshdlive.xyz":[0],"gamevault.cam":[26],"gasobni.com":[5],"gawbne.com":[0],"gaysex69.net":[0],"gcamupdater.com":[16],"gdriveplayer.*":[1],"gdriveplayer.me":[2],"gerardopandolfi.com":[9],"get-to.link":[0],"gettapeads.com":[0],"gfx-station.com":[16],"gismeteo.by":[53],"givemenbastreams.com":[0],"givemenflstreams.com":[0],"glav-dacha.ru":[4],"gledajcrtace.xyz":[0],"glodls.to":[0],"godstoryinfo.com":[54],"gomo.to":[0,13,1],"gomoviesfree.page":[1],"gorecenter.com":[9],"gostynska.pl":[42],"grammarhow.com":[9],"gry.wp.pl":[11,12],"guidon40hyporadius9.com":[0],"guitarrist.ru":[4],"gulftech.live":[26],"gwiazdy.wp.pl":[11],"h-donghua.xyz":[9],"haho.moe":[0],"hala-tube.net":[0],"hawsa.site":[26],"hayalistic.com.tr":[5],"hdhub4u.cc":[9],"hdsaprevodom.com":[0],"hegra.cam":[26],"hegry.site":[26],"hentaihaven.com":[55],"hentailegendado.com":[9],"hentaistream.co":[0],"hentaitk.net":[0],"hentaiworld.tv":[0],"hesgoal.tv":[0],"hexupload.net":[0,13],"hianime.*":[5],"hindisink.com":[16],"hiperdex.com":[0],"hispasexy.org":[0],"historynotes.ru":[4],"hitprn.com":[0],"hm4tech.info":[45],"hollymoviehd.cc":[0],"hopepaste.download":[0],"hornylips.com":[0],"horoskop.wp.pl":[12],"horoskopy.cz":[56],"housecardsummerbutton.com":[0],"hqcelebcorner.net":[0],"hwnaturkya.com":[0],"ibooks.to":[9],"iceporn.com":[57],"ico3c.com":[5],"idealsad.com":[4],"idolsblog.tv":[0],"idrom.top":[37],"igay69.com":[9],"igg-games.com":[10],"iir.ai":[13],"ijvam.com":[35],"iklandb.com":[0],"iklife.ru":[4],"ilifehacks.com":[29],"illink.net":[0,5],"ilovetoplay.xyz":[5],"imagepond.net":[58,59],"imagetwist.com":[60],"imgdawgknuttz.com":[0,31],"imgrock.net":[0],"imgsto.com":[0],"imwmi.com":[9],"imx.to":[0],"incestflix.com":[0],"info-effect.ru":[4],"infosgj.free.fr":[0],"innateblogger.com":[16],"ipacrack.com":[61],"iptvcodes.xyz":[62],"iptvxtreamcode.blogspot.com":[62],"irootapk.net":[37],"isekaitube.com":[63],"it-doc.info":[4],"itdmusics.com":[0],"itdmusicy.com":[37],"itopmusic.com":[0],"itopmusic.org":[0],"itpassportgokaku.com":[9],"ixtira.tv":[4],"jarocinska.pl":[42],"jastrzabpost.pl":[24],"javbangers.com":[54],"javboys.com":[0],"javhoho.com":[0],"javhun.com":[0],"javleak.com":[0],"javmost.*":[0],"javnow.net":[9],"javstream.com":[25],"jimpenopisonline.online":[5],"jiofiles.org":[0],"jixo.online":[35],"jorpetz.com":[0],"joyarcade.cam":[26],"joyousplay.xyz":[5],"jpop80ss3.blogspot.com":[0],"jpopsingles.eu":[0],"juba-get.com":[0],"justfullporn.org":[0],"justpicsplease.com":[25],"ka3boly.site":[26],"kafeteria.pl":[11,12],"kalosha.site":[26],"kantotinyo.com":[0],"kat.*":[30],"kat.fun":[30],"kat2.*":[30],"kat2.app":[30],"kat2.space":[30],"kat2.website":[30],"kat2.xyz":[30],"katbay.*":[30],"katfreak.*":[30],"kathleenmemberhistory.com":[0],"kathydra.*":[30],"katkickass.*":[30],"kattracker.*":[30],"kattracker.com":[30],"kdvqi.xyz":[16],"keeplinks.org":[0],"kick4ss.*":[30],"kick4ss.net":[30],"kickass-usa.*":[30],"kickass.*":[30],"kickass.cd":[30],"kickass.earth":[30],"kickass.id":[30],"kickass.kim":[30],"kickass.love":[30],"kickass.name":[30],"kickass.one":[30],"kickass.vc":[30],"kickass.ws":[30],"kickass2.*":[30],"kickass2.app":[30],"kickass2.fun":[30],"kickass2.mobi":[30],"kickass2.online":[30],"kickass2.space":[30],"kickass2.top":[30],"kickass2.website":[30],"kickass2.xyz":[30],"kickassanime.mx":[64],"kickassanimes.ru":[64],"kickassaustralia.*":[30],"kickassbay.*":[30],"kickassdb.*":[30],"kickassfull.*":[30],"kickassgo.*":[30],"kickassgo.com":[30],"kickasshydra.*":[30],"kickassindia.*":[30],"kickasskat.*":[30],"kickassminds.*":[30],"kickassmovies.*":[30],"kickasspk.*":[30],"kickasst.*":[30],"kickasstorrent.cr":[30],"kickasstorrents.*":[30],"kickasstorrents.fun":[30],"kickasstorrents.icu":[30],"kickasstorrents.mobi":[30],"kickasstorrents.to":[30],"kickasstorrents2.*":[30],"kickasstracker.*":[30],"kickasstrusty.*":[30],"kickassuk.*":[30],"kickassunlocked.*":[30],"kickassz.*":[30],"kickassz.com":[30],"kinemania.tv":[0],"kissanime.nz":[13],"kissanimee.ru":[0],"kkat.*":[30],"kkat.net":[30],"kkickass.*":[30],"klodzko24.eu":[42],"kobieta.wp.pl":[11,12,24],"komorkomania.pl":[11],"kopomko.ru":[4],"korso.pl":[42],"korso24.pl":[42],"korsokolbuszowskie.pl":[42],"korsosanockie.pl":[42],"ksiazki.wp.pl":[11,12],"kuchnia.wp.pl":[11,12],"kulikavto.ru":[4],"kurnik.pl":[65],"kusonime.com":[66],"kuxxx.com":[0],"kwik.cx":[0],"lacittadisalerno.it":[9],"laptopmag.com":[67],"latestmanga.net":[68],"latinblog.tv":[0],"latinomegahd.net":[0],"laweducationinfo.com":[54],"leakite.com":[69],"leaknud.com":[70],"lechetube.com":[0],"leeapk.com":[71],"leechall.com":[0],"leechpremium.link":[0],"legendas.dev":[0],"legendei.net":[0],"lesbian8.com":[17],"lewdsteam.com":[14],"lightdl.xyz":[0],"lightdlmovies.blogspot.com":[0],"lilymanga.net":[9],"limpaso.com":[16],"link.codevn.net":[61],"link1s.net":[0],"linkebr.com":[0],"linkjust1.com":[0],"livebiz.in":[16],"liveinternet.ru":[53],"livekoora.info":[16],"lookmovie.ag":[5],"love-mother.ru":[4],"lulustream.com":[0],"lumpics.ru":[4],"luongovincenzo.it":[19],"m3uiptv.com":[9],"maftou7.site":[26],"magazyn.wp.pl":[11,12],"magicpsd.com":[38],"mal3oub.site":[26],"manga-lek.net":[0],"manga-mx.com":[0],"manga1000.*":[72],"mangaclash.com":[0],"mangagenki.me":[0],"mangajokomik.blogspot.com":[0],"mangasee123.com":[2],"mangoporn.net":[0],"manhwa-raw.com":[73],"manhwahentai.me":[74],"manyakan.com":[0],"manytoon.com":[75],"mapple.fun":[5],"mar3a.site":[26],"marcmello.site":[26],"marshoush.site":[26],"masahub.com":[0],"masahub.net":[0,25,28],"masaporn.xyz":[0],"mashtips.com":[9],"mastaba.site":[26],"maturetubehere.com":[17],"mediapemersatubangsa.com":[0],"mega4upload.net":[76],"megabitcomp.ru":[4],"megaddl.u4m.world":[0],"megaup.net":[13],"meicho.marcsimz.com":[9],"menstois.ru":[4],"messitv.net":[0],"mettablog.com":[9],"meusanimes.net":[0],"migration.cam":[26],"mihand.ir":[25],"milfnut.net":[77],"mimaletamusical.blogspot.com":[0],"miraculum.ml":[78],"mirrorace.*":[0],"mitly.us":[0],"mixdroop.*":[0],"mixdrop.sx":[0],"mixdrp.to":[0],"mlbbox.me":[5],"mlwbd.to":[45],"mmajunkie.usatoday.com":[79],"mobiranking.com":[16],"monafes.site":[26],"money.pl":[12,24,80],"monna2.top":[81],"moshakes.site":[26],"moto.wp.pl":[11,12],"movi.pk":[0],"movie8k.*":[0],"movieffm.net":[25],"movies4u.*":[16,66],"movish.to":[5],"mrgec.com":[35],"mrjav.net":[25],"muhager.site":[26],"musicriders.blogspot.com":[0],"mydizajn.ru":[4],"myfilmyzilla.com":[9],"myflixerz.to":[5],"myonvideo.com":[0],"myvidster.com":[0],"mzansifun.com":[0],"namethatporn.com":[82],"natabanu.com":[0],"nawalakarsa.id":[9],"netfapx.com":[54],"newepisodes.co":[13],"nhentai.to":[25,28],"nicesss.com":[0],"niyogbd.xyz":[45],"nnmclub.to":[83,84],"noblocktape.com":[0],"nocensor.*":[0],"nocensor.sbs":[0],"notebookcheck-hu.com":[85],"notebookcheck-ru.com":[85],"notebookcheck-tr.com":[85],"notebookcheck.*":[85],"nowaruda24.pl":[42],"nozomi.la":[25],"nsfwr34.com":[0],"nsw2u.*":[9,5],"nu6i-bg-net.com":[0],"nudecelebsimages.com":[25],"nudemasta.com":[9],"nudepicturearchive.com":[86],"nudostar.com":[25],"nzbstars.com":[0,86],"oblcit.ru":[4],"oceanofcompressed.xyz":[9],"ofre15.online":[26],"ofreok.online":[26],"ohjav.com":[0],"oii.la":[5],"okanime.tv":[0],"olamovies.*":[5],"oneflix.pro":[0],"onehack.us":[87],"onlyfullporn.video":[0],"open.fm":[11],"opinie.wp.pl":[11],"originporn.com":[0],"otakuporn.com":[9],"ouo.io":[0],"ourcoincash.xyz":[37],"ovabee.com":[38],"overwatchporn.xxx":[25],"oyunindir.club":[9],"pahe.win":[0],"paidinsurance.in":[38],"papahd.club":[0],"parenting.pl":[11,12],"pasend.*":[9],"password69.com":[0],"pastemytxt.com":[0],"paulkitchendark.com":[0],"pcoptimizedsettings.com":[88],"pendidikandasar.net":[0],"penzainform.ru":[89],"peppe8o.com":[9],"pepperlive.info":[0],"phenomenalityuniform.com":[0],"picbaron.com":[0],"pictoa.com":[90],"pikabu.ru":[91],"piratebay.live":[0],"pirateiro.com":[0],"pkpakiplay.xyz":[5],"playarena.cam":[26],"playdede.*":[0],"playtube.ws":[0],"pleermp3.net":[13],"plylive.me":[0],"poapan.xyz":[0],"poczta.o2.pl":[12,80],"poczta.wp.pl":[12,80],"pogoda.wp.pl":[11],"politics-dz.com":[9],"polygamia.pl":[12,24],"popimed.com":[0],"poplinks.sbs":[16],"porncomix.info":[0],"pornleaks.in":[0],"pornofaps.com":[0],"pornoflux.com":[0],"pornotorrent.com.br":[0],"pornstreams.co":[0],"porntn.com":[0],"porntrex.com":[92],"pornxbit.com":[0],"pornxday.com":[0],"portalplock.pl":[42],"portugues-fcr.blogspot.com":[0],"primepropertynow.com":[16],"princetechzone.in":[16],"privatenudes.com":[0],"privivkainfo.ru":[4],"programdownloadfree.com":[4],"projectfreetv2.com":[0],"prostylex.org":[0],"proxybit.*":[0],"pudelek.pl":[11,12],"pureleaks.net":[93],"pxxbay.com":[0],"pysznosci.pl":[11,12],"quest4play.xyz":[5],"questloops.com":[9],"qzlyrics.com":[29],"r18.best":[0],"rainbowsky.ru":[4],"rapelust.com":[0],"rawdex.net":[0],"rawicz24.pl":[42],"read-onepiece.net":[0],"readcomiconline.li":[94,95],"regenzi.site":[26],"reit-hentai.com":[9],"repack-games.com":[13],"retro-fucking.com":[0],"retrotv.org":[0],"reviewhub.vip":[26],"reviewpalace.net":[26],"rifurl.com":[0],"rintor.*":[0],"rivofutboltv.club":[0],"rlx32.com":[16],"rlx7.com":[16],"rlxoff.com":[16],"rlxtech24h.com":[16],"rogoyume.jp":[9],"roweroweporady.pl":[42],"rsgames.xyz":[54],"rugraphics.ru":[4],"rule34hentai.net":[0,25,86],"rusadmin.biz":[4],"russkiiyazyk.ru":[4],"rybnik.com.pl":[96],"safary.site":[26],"safemodapk.com":[9],"sakurafile.com":[0],"sam-sdelay.ru":[4],"samelectrik.ru":[4],"sanet.st":[0],"satisfactory-calculator.com":[88],"scat.gold":[0],"scatfap.com":[0],"schildempire.com":[9],"scnlog.me":[0],"scoresports786.com":[97],"sdelaicomp.ru":[4],"se.pl":[42],"seeflix.to":[5],"seegames.xyz":[0],"segurosdevida.site":[0],"sekreti-domovodstva.ru":[4],"selfmadetrip.com":[4],"send.cm":[13],"serviceyard.net":[4],"sexdicted.com":[0],"sexgay18.com":[0],"sexofilm.co":[0],"sextgem.com":[0],"sexuhot.com":[31],"sgpics.net":[0],"shabory.site":[26],"shadowrangers.live":[0],"shallal.site":[26],"sharemods.com":[0],"shareus.io":[45],"sharevideo.pl":[3],"shavetape.*":[0],"shemalesin.com":[17],"shinden.pl":[98],"short.pe":[0],"shortix.co":[16],"shorttrick.in":[16],"shrink.icu":[0],"shrinkme.in":[0],"silverblog.tv":[0],"silverpic.com":[0],"simpsonizados.me":[0],"siska.video":[86],"siteget.net":[0],"sitenable.*":[0],"sketchup.cgtips.org":[99],"skidrowcodex.net":[0],"skiplinks.xyz":[14],"skymovieshd.*":[2],"slink.bid":[0],"slutmesh.net":[25],"smallencode.me":[0],"smashy.stream":[28],"smoner.com":[0],"snahp.it":[0],"snow-motion.ru":[4],"soap2day.*":[5],"socceron.name":[0],"socceronline.me":[0],"soccerstreams.net":[2],"softfully.com":[9],"solotrend.net":[9],"sortporn.com":[17],"sportowefakty.wp.pl":[11,12],"sports-stream.*":[0],"sports24.*":[0],"sportschamp.fun":[0],"sportssoccer.club":[0],"sportstream.tv":[0],"sprintotvet.ru":[4],"ssrmovies.win":[1],"stape.fun":[0],"stapewithadblock.monster":[0],"steamcrackedgames.com":[100],"stfly.me":[68],"stirr.com":[101],"stly.link":[102],"stream2watch.*":[16],"streamadblockplus.com":[0],"streamgoto.*":[0],"streamhub.to":[0,25],"streamlord.com":[5],"streamsport.*":[0],"streamsport.pro":[13,2,103],"streamta.*":[0],"streamtapeadblockuser.*":[0],"streamz.*":[0],"streamzz.*":[0],"strikeout.*":[0],"strikeout.im":[5],"strtape.*":[0],"strtapeadblock.me":[0],"strtapewithadblock.*":[0],"studydhaba.com":[9],"subsidii.net":[4],"sukidesuost.info":[0],"sukkisukki.com":[62],"superpsx.com":[9],"svoimi-rykami.ru":[4],"swatalk.com":[9],"swzz.xyz":[0],"sxyprn.net":[25],"symbaloo.com":[104],"synonimy.pl":[105],"tapeadsenjoyer.com":[0],"tapeadvertisement.com":[0],"tapelovesads.org":[0],"tapewithadblock.org":[0],"teamos.xyz":[0],"tech.wp.pl":[11],"techland.live":[26],"technoob.info":[6],"techplanet.cam":[26],"teen-wave.com":[0],"tehnika.expert":[4],"tejtime24.com":[106],"telefongid.ru":[4],"teleshow.wp.pl":[11,12],"televisiononline.gratis":[9],"tennisstreams.me":[0],"territorioleal.com":[9],"textstudio.com":[107],"the-scorpions.com":[9],"theblueclit.com":[0],"thebussybandit.com":[0],"thedaddy.*":[5],"thedaddy.to":[5],"thehouseofportable.com":[13],"thekat.*":[30],"thekat.cc":[30],"thekickass.*":[30],"thelibertydaily.com":[108],"themoviesflix.*":[0],"thepiratebay0.org":[0],"thepiratebay10.org":[0],"thesexcloud.com":[0],"thesport.lol":[5],"thiruttuvcd.xyz":[0],"thothub.to":[54],"threezly.com":[9],"tightsexteens.com":[0],"tii.ai":[13],"tipblogg.com":[9],"tko.pl":[42],"tmail.io":[51],"to-travel.net":[16],"tokyomotion.com":[25],"topembed.pw":[5],"tophentaicomics.com":[109],"topkickass.*":[30],"topkickass.org":[30],"torrage.info":[0],"torrentdosfilmeshd1.net":[0],"torrentkat.*":[30],"torrentskickass.*":[30],"tournguide.com":[102],"toysew.ru":[4],"tpi.li":[5],"transtube.tv":[17],"treasl.com":[16],"trustmyscience.com":[9],"truyenbanquyen.com":[9],"truyengihotnhat.com":[25],"tulodz.pl":[42],"turbogvideos.com":[0],"turystyka.wp.pl":[11,12],"tutsnode.com":[9],"tutsnode.net":[29],"tutsnode.org":[9],"tv.wp.pl":[11],"tvn.pl":[42],"tvplusgratis.com":[0],"tvply.me":[0],"tvserialnews.in":[16],"tvseries.video":[0],"twojeip.wp.pl":[12],"uii.io":[0],"un-block-voe.net":[0],"up-4ever.net":[76],"uploadrar.com":[13],"upstream.to":[0],"uqload.*":[5,68],"urlbluemedia.*":[13],"urochsunloath.com":[0],"usagoals.*":[0],"usatiki.ru":[4],"userscloud.com":[13],"ustream.to":[0],"ustroim-prazdnik.info":[4],"veganinja.hu":[9],"veo-hentai.com":[9],"verpornocomic.com":[0],"vibez.pl":[12],"viborprost.ru":[4],"vichitrainfo.com":[54],"vidara.so":[5],"vidara.to":[5],"vidavaca.cc":[5],"vidchampions.com":[5],"video.az":[0],"videomega.co":[2],"videoproxy.*":[0],"videostreaming.rocks":[0],"vidmatrixa.com":[5],"vidsgator.com":[25],"vidsrc.*":[1,2],"vidz7.com":[0],"vidzy.org":[5],"vipbox.*":[5],"vipbox.ga":[0],"vipboxtv.*":[0],"vipleague.*":[5],"viprow.*":[0],"virpe.cc":[0],"viveseries.com":[0],"vixcloud.co":[5],"voe-unblock.*":[0],"voe.sx":[0],"voeunbl0ck.com":[0],"voeunblk.com":[0],"voeunblock.com":[0],"voeunblock2.com":[0],"vpolshchi.pl":[11,12],"vstorrent.org":[0],"watchadsontape.com":[0],"watchcriminalminds.com":[0],"watchdoctorwhoonline.com":[0],"watchop.live":[0],"watchpsychonline.net":[0],"watchseries.*":[0],"wawalove.wp.pl":[11],"webcamrips.com":[0],"weszlo.com":[42],"wiadomosci.wp.pl":[11,12],"wickedspot.org":[0],"wideo.wp.pl":[11,12],"widgets.kinopoisk.ru":[110],"wigilive.com":[0],"wikibuff.com":[9],"windowstune.ru":[4],"witanime.best":[0],"world-iptv.club":[9],"worldstreams.watch":[0,70],"wowlive.info":[0],"wristreview.com":[9],"wroclaw.wp.pl":[11],"www.kinopoisk.ru":[110],"www.o2.pl":[11],"www.wp.pl":[12,24,80],"wwwsct.com":[0],"wwwstream.pro":[0],"wxx.wtf":[111],"xanimeporn.com":[0],"xblog.tv":[0],"xestreams.com":[0],"xhamster11.com":[112],"xporn.to":[37],"xpornium.net":[0],"xsober.com":[0],"xszav2.com":[113],"xxvideoss.org":[0],"xxx18.uno":[0],"xxxwebdlxxx.top":[0],"xxxxvideo.uno":[0],"xxxymovies.com":[25],"y2meta.net":[5],"yandex.*":[110],"yespornpleasexxx.com":[114],"yjiur.xyz":[16],"yomovies.*":[0],"youjax.com":[0],"youmath.it":[115,116,117],"yourdailypornvideos.ws":[0],"yourimageshare.com":[38],"yourupload.com":[0],"yoxplay.xyz":[5],"ytmp3eu.com":[0],"ytstv.me":[0],"ytstvmovies.*":[0],"yurineko.net":[25],"zakonguru.com":[4],"zalupa.icu":[13],"zeriun.cc":[34,0,118],"zinchanmanga.com":[25],"zobacz.ws":[0,13],"zonarutoppuden.com":[0],"zplayer.live":[0],"zw.pl":[119],"zwielkopolski24.pl":[42]},"where":[{"path":"/strefapilota","hosts":["pilot.wp.pl"],"rules":[11,12]}],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["_pop"],["glxopen"],["GLX_GLOBAL_UUID_RESULT"],["LAST_CORRECT_EVENT_TIME"],["fpm_adbDetect"],["zfgproxyhttp"],["adConfig"],["getLink"],["__AABStatus"],["ai_front"],["bbHideDiv"],["Object.prototype.callBids"],["Object.prototype.directOnly"],["Fingerprint2"],["AdProvider"],["td_ad_background_click_link"],["checkAdsStatus"],["__spotSettings"],["__reg_events"],["ai_adb"],["__C"],["setExoCookie"],["tsvdRandomLink"],["flaged"],["Object.prototype.reloadedSlots"],["__aaZoneid"],["openPopUnder"],["absrc"],["handleException"],["ai_adb_get_script"],["ospen"],["atOptions"],["TestAd"],["zoneSett"],["p$00a"],["onpopstate"],["checkAdBlocker"],["AdblockRegixFinder"],["detectAdBlock"],["ASCDP"],["u_cfg"],["adScript"],["adquestoConfig"],["pbjs"],["initEPNB"],["antiAdBlockerHandler"],["ADS_URL"],["showAdblockCard"],["showWarning"],["isRoadBlock"],["Object.prototype.detect"],["detectAdblock"],["_mo"],["yaads"],["window.onload"],["Script_Manager"],["shaman"],["mobileAdvPop"],["_ipPopunderId"],["ipTrackAdClick"],["shouldShowAd"],["checkDomain"],["onload"],["PopunderSequencerConfig"],["d223ad9a"],["abask"],["app_advert"],["_sp_"],["onClickTrigger"],["ai_check_block"],["afStorage"],["__lxCfg"],["document.ready"],["advads_passive_placements"],["ClickNotifier"],["adsConfig"],["__u4AbInit"],["zone_id"],["fairAccess"],["gnt"],["Object.prototype.gafDirect"],["tatus"],["dataLayer"],["sc_adv_out"],["v"],["ab_cl"],["Pub2"],["adregain_wall"],["probeScript"],["u0"],["tiPopAction"],["Ya"],["__showPush"],["popName"],["ads_urls"],["checkAdsBlocked"],["__loadnow"],["xorEncryptDecrypt"],["AdservingModule"],["Databdcacb"],["spu_createCookie"],["adBlockEnabled"],["__sfbAdWall"],["TID"],["bannerGetSlotsConfig"],["showAddbockerMsg"],["checkAdBlock"],["ADBLOCK"],["hpi"],["pop_init"],["Object.prototype.adSystem"],["openPop"],["wio-vpopunder"],["zoneId"],["i7oo"],["txt_str_w"],["text_string_warn"],["hey_PIA"],["ckllk"],["adBlockMessage"]];
const run = function abortOnPropertyWrite(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function abortOnPropertyWrite(source, property) {
    if (!property) {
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
      setPropertyAccess(base, prop, {
        set: abort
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
  function isEmptyObject(t) {
    return 0 === Object.keys(t).length && !t.prototype;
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
    abortOnPropertyWrite.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "abort-on-property-write", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
