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
const numbers = pickRules({"hosts":{"089u.com":[0],"0cbcq8mu.com":[1],"0deh.com":[1],"0hn75.icu":[1],"0vg9r.com":[1],"1069boys.net":[1],"123av.com":[1],"1337x.*":[2],"1337x.pro":[2],"173.249.8.3":[1],"188.166.182.72":[1],"1bdz3.world":[1],"1cloudfile.com":[1],"1minx.com":[1],"1movielinkbd.com":[1],"1moviesz.to":[1],"222i8x.lol":[1],"2471688.xyz":[1],"26efp.com":[1],"279kzq8a4lqa0ddt7sfp825b0epdl922oqu6.fun":[1],"2aozkkm.sbs":[1],"2d6ux.info":[1],"38x.io":[1],"398fitus.com":[1],"3hentai.net":[1],"3ixcf45.cfd":[1],"44anime.net":[1],"4k2h4w04.xyz":[1],"4khd.com":[3,1],"4meplayer.pro":[1],"4porno365.biz":[1],"4up.pics":[1],"555fap.com":[1],"5gxno.info":[1],"5masterzzz.*":[1],"5mgz1.com":[1],"5play.app":[1],"5rr03ujky5me3sjzvfosr6p89hk6wd34qamf.fun":[1],"6jlvu.com":[1],"6v254h9v.xyz":[1],"720video.me":[1],"76078rb.sbs":[1],"7fractals.icu":[3],"7misr4day.com":[1],"7mmtv.upns.live":[1],"9anime.*":[1],"9animetvs.pro":[1],"9n8o.com":[1],"a.pornoakt.club":[1],"aagmaal.com":[1],"ab.nanacdn.com":[4],"abstream.to":[1],"abysplayer.xyz":[4],"abysscdn.com":[4],"abyssplayer.com":[4],"adblockeronstape.me":[1],"adblockplustape.xyz":[1],"adblockstreamtape.*":[1],"adblockstrtape.link":[1],"adblockstrtech.link":[1],"adblocktape.*":[1],"adshnk.com":[1],"adshort.*":[1],"adshrink.it":[1],"adultclips.xyz":[1],"adultgamescollector.com":[1],"advertape.net":[1],"advertisertape.com":[1],"afreesms.com":[1],"ai18.pics":[1],"aii.sh":[1],"akwam.*":[1],"alex71.com":[1],"all-free-download.com":[1],"allinoneblog.duckdns.org":[5],"allinonerebornvip.blogspot.com":[5],"allnporn.com":[1],"allpornstream.com":[1],"allsports-tv.ru":[1],"analsexstars.com":[1],"anarchy-stream.com":[1],"anikai.to":[1],"animahd.com":[1],"animehay01.site":[1],"animekai.fi":[1],"animekai.fo":[1],"animekai.gs":[1],"animekai.la":[1],"animelok.live":[1],"animeunity.*":[6],"antiadtape.com":[1],"aparat.cam":[1],"api.savemedia.website":[1],"apiyt.com":[1],"apkmoddone.com":[7],"apkmody.fun":[1],"apksum.com":[1],"app.link2unlock.com":[1],"area.waffi.cloud":[1],"arigl.com":[1],"asmrfreeplayer.fun":[4],"assia.*":[1],"assia23.com":[1],"av.seeks.cloud":[1],"av01.*":[1],"babestube.com":[1],"barsportbar.com":[1],"bclikeqt.com":[1],"be43473e.fun":[1],"beinmatch.*":[8],"bembed.net":[1],"bessporno.me":[1],"best-cpm.com":[1],"best-links.org":[1],"bestcash2020.com":[1],"bestmp3converter.org":[1],"bf0skv.org":[1],"bgwp.cc":[1],"bigbuttshubvideos.com":[1],"bigwarp.*":[1],"bingespree.net":[1],"bitdownloader.com":[1],"bitfly.io":[1],"blog.aming.info":[1],"boosteradx.online":[9],"bowfile.com":[10],"brazz.org":[1],"brbeast.com":[1],"brr-69xwmut5-moo.com":[1],"bussyhunter.com":[1],"buzzheavier.com":[11],"bxpway.org":[1],"bypass.city":[12],"bysezoxexe.com":[1],"bzzhr.co":[11],"c-ut.com":[1],"c1z39.com":[1],"camsmut.com":[1],"cap3.monster":[1],"cap3.sbs":[1],"cararegistrasi.com":[1],"cdn.hentaianimezone.com":[1],"cdn.loadvid.com":[13],"channels247.net":[1],"charexempire.com":[1],"chinese-pics.vip":[1],"chooyomi.com":[1],"ckk.ai":[1],"clickapi.net":[1],"clik.pw":[1],"clipzui.lol":[1],"clk.asia":[1],"clk.ink":[1],"clk.kim":[1],"clk.wiki":[1],"clksz.com":[1],"cloudfam.io":[1],"cloudgallery.net":[14],"cloudhostingz.com":[1],"cloudhostt.com":[1],"cloudrls.com":[1],"cloudvideo.tv":[1],"cmsdetect.com":[1],"cnxx.me":[1],"cnxxx.org":[1],"comix.to":[1],"content.st":[1],"convert2mp3.club":[1],"convert2mp3.cx":[1],"cosplay18.pics":[1],"cosplaytele.vip":[1],"cpmlink.net":[1],"crypt.cybar.to":[1],"cryptodirectories.com":[1],"crystal-launcher.net":[1],"crystal-launcher.pl":[1],"cshort.org":[15],"cslink.in":[1],"ctfile.com":[0],"curto.win":[1],"cutw.in":[1],"czzbgnw.com":[1],"daddyhd.com":[1],"daddylive.*":[1],"dailyuploads.net":[1],"damconuong.uno":[3],"darkarmy.eu.org":[16],"datavaults.co":[1],"dayuploads.com":[1],"deemix.org":[1],"designparty.sx":[1],"devuploads.com":[3],"diostream.cc":[1],"dismz4n3wp6xnr3.org":[1],"djx10.org":[1],"dlhd.*":[1],"dlsrv.online":[1],"dlupload.com":[1],"dodz.pro":[1],"doge.devs.surf":[3],"doods.to":[17],"doodss.*":[1],"doofree88.com":[18],"doooood.co":[1],"download.windowslite.net":[1],"downloaderto.com":[3],"downloadtwittervideo.com":[1],"downloadyoutubesubtitles.com":[1],"dr-farfar.com":[1],"dramaflix.cc":[1],"draplay2.pro":[1],"dromendra.com":[1],"dropgalaxy.com":[1],"dropzy.io":[1],"dsvplay.com":[1],"easymp3converter.com":[19],"easyvidplayer.com":[1],"ebd.cda.pl":[20],"egy-best.site":[1],"egybist.online":[1],"egybist.site":[1],"embed.watchasian.to":[1],"embed4me.com":[1],"embedgram.com":[1],"embedme.*":[1],"embedplayer.site":[1],"embedplayer.xyz":[21],"embedrise.com":[1],"embedseek.com":[1],"embedsports.top":[1],"embedsun.cc":[1],"embedv.net":[1],"emturbovid.com":[1],"enagato.com":[1],"englismovies.pro":[1],"enit.in":[1],"enjoy4k.*":[1],"everydayporn.co":[1],"exe.app":[1],"exee.app":[1],"exep.app":[1],"exposestrat.com":[1],"extreme-down.video":[1],"ezplayer.me":[1],"f16px.com":[1],"f4scdn.com":[3],"f4splay.vip":[3],"f51rm.com":[1],"f75s.com":[1],"falpus.com":[1],"familyporn.tv":[1],"fansmega.com":[1],"fapix.porn":[1],"fareeqx.com":[3],"faselhd.cc":[3],"fastconv.com":[19],"fastdl.app":[1],"fastpic.org":[1],"fbol.top":[1],"fc.lc":[1],"fdvzg.world":[1],"fembed9hd.com":[1],"fembedx.top":[4],"ffc786.icu":[3],"fikfak.net":[22],"fikfap.com":[1],"fikper.com":[22],"file-1bl9ruic-moon.com":[1],"file-mi11ljwj-embed.com":[1],"file-up.org":[1],"file-upload.com":[1],"filemoon-j0l2wxjk.com":[1],"filemoon.*":[1],"fileone.tv":[23],"filepress.baby":[1],"fileq.net":[1],"filerice.com":[1],"fileserve.com":[1],"filespayouts.com":[1],"filmespi.online":[4],"filmy4wap.co.in":[1],"financeehelp.com":[1],"financeguidz.com":[1],"finfang.*":[1],"fitnessplanss.com":[1],"fitpractise.com":[1],"flashbang.sh":[11],"fle-2ggdmu8q-moo.com":[1],"fle-rvd0i9o8-moo.com":[1],"flixcdn.cyou":[1],"flv2mp3.by":[24],"flvto.biz":[25],"fmodsfile.com":[3],"fmoonembed.*":[1],"fooak.com":[1],"fotodovana.com":[1],"foxtube.com":[1],"fpgvjbo5k8c8rd.org":[1],"freemanga.me":[1],"freepik.com":[26,27],"freeplayervideo.com":[28],"freexcafe.com":[1],"freexxx.to":[1],"fu-4u3omzw0.nl":[1],"fuckingfast.net":[11],"full4u.xyz":[1],"fullassia.com":[1],"fullboys.com":[1],"funlove.info":[1],"furher.in":[1],"fzmovies.*":[1],"galaxyporn.net":[1],"gamedrive.org":[1],"gayfor.us":[1],"gayforfans.com":[1],"gaystream.click":[1],"gaystream.pro":[1],"gaystream.pw":[1],"gayteam.club":[1],"gayvidsclub.com":[1],"gazzettinodelchianti.it":[1],"get-to.link":[29],"get.linkbulks.com":[1],"getav.net":[1],"getmodsapk.cc":[1],"getmodsapk.com":[1],"gettapeads.com":[1],"gfinityesports.com":[30],"givemenbastreams.com":[1],"go-streamer.net":[1],"go.cloutgist.com":[1],"go.datapendidikan.com":[31],"go.gets4link.com":[1],"go.linkfly.io":[1],"go.shareus.in":[1],"go.zovo.ink":[11],"gogoanime.*":[1],"goool7.ws":[1],"goqbiqgfas.com":[1],"gosbagotui.com":[1],"gottanut.com":[1],"gsmfile2025.blogspot.com":[3],"gupload.*":[1],"gvhot.com":[1],"gvhot.net":[1],"haes.tech":[1],"handydecor.com.vn":[32],"harlmail.com":[33],"hd21.*":[34],"hd44.com":[1],"hdplayer.gives":[1],"hellnaw.*":[1],"hentai2read.com":[35],"hentaicomics.biz":[3],"hentaicomics.pro":[1],"hentaicovid.com":[1],"hentaicovid.vip":[1],"hentaiforce.net":[1],"hentaihaven.com":[1],"hentaihaven.xxx":[1],"hentaihere.com":[1],"hentaiworld.tv":[36],"hentakugames.com":[1],"hepidrive.online":[1],"hi0ti780.fun":[1],"hianime.*":[1],"hianimez.*":[1],"hihihaha1.xyz":[4],"homejav.com":[37],"hornyleak.tv":[1],"hotchamas.com":[1],"hubfiles.ws":[1],"huzi6or1.fun":[1],"hydrahd.com":[1],"hydrax.net":[4],"hyhd.org":[1],"iceporn.*":[34],"icutlink.com":[1],"idlixku.com":[1],"iframejav.com":[1],"igay69.com":[38],"igram.world":[1],"iir.ai":[1],"iir.la":[1],"ijavtorrent.com":[1],"illink.net":[1],"imagebam.com":[1],"imagehaha.com":[39],"imagetwist.com":[39],"imgair.net":[39,14],"imgblaze.net":[39],"imgfrost.net":[39],"indojavstream.com":[1],"infinitehentai.com":[1],"infinityscans.net":[40],"infinityscans.org":[40],"infinityscans.xyz":[40],"insmyst.com":[1],"interracial.com":[34],"ip.tivix.co":[1],"iq9jhehu.fun":[1],"iqksisgw.xyz":[1],"iqsmartgames.com":[1],"isbfga.store":[3],"iseekgirls.com":[1],"itsfuck.com":[1],"javbee.*":[1],"javbee.co":[1],"javbee.vip":[1],"javfc2.xyz":[1],"javggvideo.xyz":[1],"javguard.club":[1],"javguard.xyz":[1],"javhd.icu":[1],"javiku.com":[1],"javjav.top":[1],"javlove.xyz":[1],"javplayer.cc":[1],"javplayer.me":[1],"javpoll.com":[1],"javstream.top":[1],"javsubidn.tv":[1],"javturbo.xyz":[1],"javynow.com":[1],"jeniusplay.com":[1],"jetvid.top":[4],"jmzkzesy.xyz":[1],"jockantv.com":[1],"jouasbgo.com":[1],"k6i7b.org":[1],"kagane.to":[1],"katestube.com":[1],"katfile.*":[1],"kecapku.com":[1],"keepv.id":[1],"kissanime.*":[1],"kissasian.*":[1],"kisscartoon.info":[1],"komikdewasa.art":[1],"kreditexperte.online":[1],"kzjou.com":[1],"l1afav.net":[1],"l455o.com":[1],"leakshaven.com":[41],"lewat.club":[1],"limetorrents.lol":[1],"linegee.net":[1],"link.almaftuchin.com":[1],"link.rota.cc":[1],"link1s.com":[1],"linksbypasser.com":[42],"linksly.co":[1],"listeamed.net":[1],"livecamrips.*":[1],"livecricket.is":[1],"lnbz.la":[1],"loader.to":[1],"loadx.ws":[1],"loanbixby.com":[1],"lockr.so":[43],"lokerwfh.net":[1],"loot-link.com":[44],"loot-links.com":[44],"lootdest.com":[44],"lootdest.org":[44],"lootlinks.co":[44],"losmovies.*":[1],"lostpix.com":[45],"lostshorts.com":[1],"love4u.net":[1],"lulu0.ovh":[3],"luluvdo.com":[3],"luluvdoo.com":[3],"luluvido.com":[3],"macitynet.it":[1],"magnetdl.app":[46],"magnetdl.co":[46],"mangaberri.com":[1],"mangacherri.com":[1],"mangafire.to":[1],"manhuatop.org":[1],"manhwahentai.me":[1],"masrawytrend.com":[1],"matureworld.ws":[1],"maxstream.video":[1],"mdy48tn97.com":[1],"meczyki.pl":[47],"mediafire.com":[48],"mee-cccdoz45.com":[1],"mee-x63tvple.com":[1],"mega4up.org":[1],"megatukmax.xyz":[1],"meong.club":[1],"metrolagu.cam":[1],"miiixdrop.com":[1],"miiixdrop.net":[1],"miixdrop.net":[1],"miixdrop.top":[1],"milfnut.com":[1],"mirrored.to":[1],"missav.*":[1],"missav.live":[37],"missav01.com":[37],"missav123.com":[1],"missav888.com":[1],"mitly.us":[1],"mixzdrive.com":[1],"mm9842.com":[1],"mmsi01.com":[1],"mmsi02.com":[1],"mmtv01.xyz":[1],"mntest.seeks.cloud":[1],"mobiletvshows.site":[1],"momvids.com":[34],"moo-teau4c9h-mkay.com":[1],"moon-4uemks89-embed.com":[1],"moon-fm43w1qv.com":[1],"moon-kg83docx.com":[1],"moonembed.*":[1],"moonfile-62es3l9z.com":[1],"mountainpages.cc":[1],"mov18plus.cloud":[4],"movies2watch.ru":[1],"movies2watch.tv":[1],"movies4u.*":[1],"moviesand.com":[34],"moviesapi.club":[9],"moviesapi.to":[1],"mp3-convert.org":[1],"mp3dl.cc":[1],"mp3juice.info":[1],"mrproblogger.com":[1],"msi-store.ru":[1],"muchohentai.com":[1],"multiup.io":[49],"mxdrop.click":[1],"mxdrop.top":[1],"my.mail.ru":[50],"my4w.com":[1],"mycima.kim":[1],"mycloud123.top":[1],"myflixer.is":[1],"myflixerz.nl":[1],"mygomp3.com":[1],"mylink.vc":[1],"myvidplay.com":[1],"n1mwq.org":[1],"naijaprey.tv":[3],"namethatporn.com":[51],"nangcuc.*":[1],"nangcuc.cv":[1],"nazarickol.com":[4],"net11.cc":[1],"nexify-zone.com":[3],"nhdapi.com":[1],"nhentai.net":[1],"nhentai.to":[1],"nicomanga.com":[1],"nihonkuni.com":[1],"ninja.io":[1],"noblocktape.com":[1],"nomorflix.cc":[1],"notube.cc":[52],"notube.io":[53],"notube.net":[1,54],"notube.re":[55],"np-downloader.com":[3],"nptsr.live":[1],"nslhm80.cfd":[1],"ntuplay.xyz":[1],"nutripulse.one":[1],"nuuuppp.*":[1],"nuvid.tv":[1],"nxprime.in":[1],"nyaa.land":[1],"nzn3.org":[1],"oei.la":[1],"oii.io":[1],"oii.la":[1],"oisauh.com":[1],"oko.sh":[1],"old-young.net":[3],"olympustaff.com":[3],"omma.top":[1],"oncehelp.com":[1],"onionplay.*":[1],"onionplay.media":[1],"onlinevideoconverter.party":[1],"only-tv.org":[56],"onlymp3.to":[57],"ontiva.com":[1],"ontivi.net":[1],"oxax.tv":[1],"pagalworld.us":[1],"pahe.*":[1],"paid4.link":[1],"paid4file.com":[1],"pandamovies.*":[1],"payskip.org":[1],"pbtube.co":[1],"pelisplus-oficial.com":[46],"phimgi.tv":[1],"pig69.com":[1],"pistona.xyz":[1],"pixsera.net":[39],"pkr.pw":[1],"planetsuzy.org":[1],"play.iporngay.com":[6],"play.upns.live":[1],"playembedapi.site":[4],"player-cdn.com":[4],"player.321movies.xyz":[4],"player.bestrapeporn.com":[1],"player.desenefaine.net":[1],"player.euroxxx.net":[1],"player.hdgay.net":[1],"player.videasy.*":[1],"player2.cdnlivestream.xyz":[1],"player4me.*":[1],"playhydrax.com":[4],"playtube.ws":[1],"pns.pro":[1],"ponselharian.com":[1],"porn3dx.com":[3],"porn4days.blue":[1],"porn4f.com":[1],"pornbusy.com":[1],"porner.io":[3],"pornez.cam":[1],"pornharlot.net":[1],"pornhottube.com":[1],"pornlib.*":[1],"porno-incest.net":[1],"pornotorrent.eu":[1],"pornslash.com":[1],"pornwatch.ws":[1],"pornx.to":[1],"pornxs.com":[1],"pouvideo.*":[1],"pouvideo.cc":[1],"povvldeo.*":[1],"povwideo.*":[1],"powcloud.*":[1],"powstream.*":[1],"powv1deo.*":[1],"powwideo.*":[1],"primesrc.me":[1],"primesunny.click":[1],"primevid.click":[1],"primewire.*":[1],"primewire.pw":[1],"primewire.tf":[1],"prostoporno.*":[1],"puregirl.tv":[1],"pussy.org":[1],"pyy79.art":[1],"qa2h.com":[1],"qiwi.gg":[58],"qmh.sex":[1],"rajasthan.gov.in":[59],"ranoz.gg":[1],"rawinu.com":[1],"rawkuma.com":[1],"realpornclip.com":[1],"redirect-ads.com":[4],"rifurl.com":[1],"rlx32.com":[3],"rlx7.com":[1],"rootz.so":[1],"rosefile.net":[1],"rpmlive.online":[1],"rpmplay.online":[1],"rtally.link":[1],"rule34video.co":[1],"rupadirecta.lat":[3],"rupertisdivingintoocean.com":[1],"s1p1cd.com":[1],"s3qf2.fun":[1],"safeku.com":[60],"sakuhentai.net":[1],"savefiles.com":[61],"savefrom.net":[1],"savelinks.me":[1],"savevideo.tube":[1],"scanwp.net":[3],"sciaga.pl":[62],"seekplayer.vip":[1],"seekplays.com":[1],"selfhostt.com":[1],"semawur.com":[1],"semprefi-hdm6l8jq.fun":[1],"sendvid.com":[63],"seriezloaded.com.ng":[22],"serverguidez.com":[1],"sexypornpictures.org":[1],"sg.hu":[64],"sharedwebs.com":[1],"shavetape.*":[1],"shemalestube.com":[1],"shortearn.in":[1],"shortnest.com":[1],"shrinkforearn.in":[1],"shrinkme.*":[1],"shrt10.com":[1],"sitefilme.com":[1],"skidrowcodex.net":[34],"skincarie.com":[1],"sledujfilmy.online":[1],"sledujfilmy.tv":[1],"slink.bid":[1],"slreamplay.cc":[1],"smashystream.*":[1],"sons-stream.com":[1],"sotwe.com":[1],"spankbang.com":[1],"spankbang.mov":[1],"spankbang.party":[1],"speedporn.net":[1],"spencerdevs.xyz":[1],"sport-24tv.ru":[1],"sport7.biz":[1],"sportbox.ws":[1],"sporting77.com":[1],"sportsonline.*":[1],"sportssoccer.club":[1],"srnky.com":[1],"ssdhostting.com":[1],"sssinstagram.com":[1],"ssyoutube.com":[1],"stapadblockuser.info":[1],"stapadblockuser.xyz":[1],"stape.fun":[1],"stapewithadblock.monster":[1],"starlive.xyz":[1],"stbemucode.com":[1],"steampiay.cc":[1],"steamplay.*":[1],"steanplay.*":[1],"stemplay.*":[1],"stephenking-c8bxyhnp.fun":[1],"sterham.net":[1],"stfly.me":[1],"stilltube.com":[1],"stmup.*":[1],"storiesig.info":[1],"straemplay.*":[1],"strcloud.link":[1],"stre4mpay.one":[1],"stre4mplay.*":[1],"streamabc.xyz":[1],"streamadblocker.*":[1],"streamadblockplus.com":[1],"streamdesi.com":[1],"streamhls.to":[1],"streamp1ay.*":[1],"streampiay.*":[1],"streamporn.nl":[1],"streamsb.net":[1],"streamta.*":[1],"streamtape.*":[1],"streamtapeadblock.*":[1],"streamtapeadblockuser.*":[1],"streamup.ws":[1],"streamvid.dev":[1],"streamz.*":[65],"streamzz.*":[65],"streanplay.*":[1],"strmup.*":[1],"strtape.*":[1],"strtapewithadblock.*":[1],"sub4unlock.com":[66],"supersextube.pro":[1],"surrit.store":[1],"svstream.cc":[1],"sweet-tv.net":[1],"swhoi.com":[1],"swiftuploads.com":[1],"taboodaddy.com":[3],"taboofox.com":[1],"tamilmv.nocensor.*":[1],"tapeadsenjoyer.com":[1],"tapeadvertisement.com":[1],"tapeantiads.com":[1],"tapelovesads.org":[1],"tapepops.com":[1],"tapewithadblock.org":[1],"techacode.com":[32],"techbixby.com":[1],"techbloogs.com":[1],"techgeek.digital":[1],"tei.ai":[1],"teknoasian.com":[1],"teleriumtv.com":[1],"tempatwisata.pro":[67],"templetoons.com":[1],"terashare.co":[68],"thebypasser.com":[1],"themepluginblog.com":[1],"themezon.net":[1],"tii.ai":[1],"tii.la":[1],"tioplayer.com":[1],"tmearn.com":[1],"tny.so":[1],"tophostdeal.com":[1],"torrentio.to":[3],"torrentmac.net":[1],"torrentproject2.*":[1],"totalsportekhd.st":[1],"totalsporteki.st":[1],"totv.org":[1],"tpead.net":[1],"tpi.li":[1],"tpz6t.com":[1],"trashbytes.net":[11],"travelironguide.com":[1],"tubeload.co":[1],"tubeon.*":[34],"tubewav.com":[1],"tuborstb.co":[1],"tui.click":[1],"tukipasti.com":[1],"turbovid.co":[1],"tutwuri.id":[1],"tvi.la":[1],"tvseries.in":[69],"u6lyxl0w.xyz":[1],"udvl.com":[1],"uflash.tv":[70,71],"unicorn.asso.eu.org":[1],"universal-lover-zz.icu":[3],"up-4ever.net":[1],"up-load.io":[1],"upfiles.app":[1],"upfilesgo.com":[1],"uploadfiles.*":[1],"uploadgig.com":[1],"uploady.io":[1],"upns.live":[1],"upns.online":[1],"uprotector.xyz":[1],"upstream.to":[1],"upvid.*":[1],"url.namaidani.com":[1],"usagoals.*":[1],"uthr5j7t.com":[1],"v6embed.xyz":[1],"vares.top":[38],"vdl.np-downloader.com":[22],"vebma.com":[72],"veev.to":[17],"vembed.net":[1],"vercel.app":[1],"vercomicporno.com":[3],"vevocloud.com":[13],"vgembed.com":[1],"vgfplay.xyz":[1],"vid-guard.com":[1],"vidara.to":[1],"viddown.net":[3],"vidembed.*":[1],"videoporn.tube":[1],"videos.remilf.com":[1],"videoseyred.in":[1],"videovard.*":[1],"vidfast.vc":[1],"vidguardto.xyz":[1],"vidlink.pro":[1],"vidmoly.me":[1],"vidmoly.net":[1],"vidmoly.to":[1],"vidnest.fun":[1],"vidnest.io":[1],"vidnest.live":[1],"vidplayer.live":[1],"vids.st":[1],"vidsrc.*":[1],"vidsrc2.*":[1],"vidsvidsvids.com":[1],"viduyy.com":[1],"vidzen.fun":[1],"vik1ngfile.site":[1],"vikingf1le.us.to":[1],"viks.tv":[1],"vinovo.to":[1],"viprow.nu":[73],"vivatube.*":[34],"vixcloud.*":[6],"vqjhqcfk.fun":[1],"vtbe.net":[74],"vtube.network":[74],"vtube.to":[74],"w4files.ws":[1],"waffi.cloud":[22],"walftech.com":[38],"wallpaperalchemy.com":[3],"watch-jav-english.live":[1],"watchadsontape.com":[1],"watchfreejavonline.co":[1],"watchfun.my":[1],"watchjavonline.com":[1],"watchluna.com":[1],"watchluna.to":[1],"watchpornx.com":[1],"we25.vn":[75],"web.nxsha.app":[3],"weloma.*":[1],"weloma.art":[1],"westmanga.me":[1],"wifi4games.com":[76],"wikwiki.cv":[1],"work.ink":[12],"www-y2mate.com":[1],"www.rtally.xyz":[77],"x-x-x.tube":[1],"xcoic.com":[1],"xdabo.com":[1],"xemphimgi.net":[1],"xittv.net":[1],"xkeezmovies.com":[1],"xmorex.com":[37],"xojav.com":[37],"xporn.mom":[1],"xpornium.net":[1],"xsz-av.com":[1],"xtoons.art":[1],"xvideos-full.com":[1],"xxxshake.com":[1],"xztgl.com":[1],"y2down.cc":[1],"y2mate.*":[1],"y2meta-uk.com":[78],"y2tube.pro":[1],"yasir252.com":[1],"ybspw.com":[1],"yeptube.*":[1],"yesporn.io":[3],"yesvids.com":[1],"yflix.to":[1],"ymp4.download":[1],"younetu.*":[1],"yout.pw":[1],"youtnbe.xyz":[1],"youtubetomp3music.com":[1],"youzik.com":[79],"yt-shorts-dl.com":[3],"yt1s.com.co":[1],"ytapi.cc":[1],"ytmp3.cc":[1],"ytmp3.la":[1],"ytmp3.mobi":[80],"ytmp3.nu":[1],"ytmp3.wtf":[1],"ytmp3s.nu":[1],"z12z0vla.*":[1],"z1ekv717.fun":[1],"z4h4.com":[1],"za.gl":[81],"za.uy":[81],"zdrive.to":[1],"zeefiles.download":[1],"zegtrends.com":[1],"zetporn.com":[1],"zflix.me":[1],"ziggame.com":[82],"zikurat.media":[83],"zjet7.com":[1],"zloekino.ru":[84],"zloekino.su":[84],"zovo.ink":[1],"zpjid.com":[1],"zplayer.live":[1],"zxcprime.icu":[3]},"where":[{"domain":"^kiryuu0\\d+\\.com","rules":[1]},{"address":"^https:\\/\\/[0-9a-z]{5}[0-9a-z]?[0-9a-z]?[0-9a-z]?[0-9a-z]?[0-9a-z]?[0-9a-z]?[0-9a-z]?\\.[a-z]{3}[a-z]?[a-z]?\\/e\\/[0-9A-Za-z]{10}[0-9a-z]?[0-9a-z]?[0-9a-z]?[0-9a-z]?[0-9a-z]?","rules":[3]},{"address":"^https:\\/\\/[0-9a-z]{5}[0-9a-z]?[0-9a-z]?[0-9a-z]?\\.[a-z]{2}[a-z]?[a-z]?[a-z]?\\/[0-9a-z-]+\\/[0-9A-Za-z]{12}[0-9A-Za-z]*\\?ref(erer)?=","rules":[1]},{"path":"^/$","hosts":["mail.ru"],"rules":[85]}],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["popjump","1"],[],["!1337x."],["_blank"],["!abyss.to","1"],["_blank","2"],["!download"],["/jump/next.php?","10","obj"],["!/home/"],["/^(?!.*(\\/d\\/)).*$/"],["!bowfile.com"],["!/(flashbang\\.sh|trashbytes\\.net|buzzheavier\\.com)/"],["/jump/next.php"],["","1"],["/tripedrated\\.xyz|salaure\\.pro|imgair\\.net\\/vip\\//"],["/(greatdexchange|onclickmega)\\.com/"],["?key=","15"],["!/(doods|veev)\\.to/"],["openExternalBrowser"],["adfpoint"],["0","cda.pl"],["pagerrentablespotlight.com"],["?key="],[".php?"],["0","flv2mp3.by"],["kenomal.com"],["clk.tradedoubler.com/click"],["aHR0cHM6Ly9jbGsudHJhZGVkb3VibGVyLmNvbS"],["/^./","1"],["exdynsrv.com"],["stealthoptional.com"],["insurance.cekresi.me"],["!/(megafly|megaurl)\\.in/"],["?c=","1"],["about:blank"],["trcktr.com"],["hyenadata"],["/pop?"],["_blank","1"],["/prcf.fiyar|themes|pixsense|.jpg/"],["/quackupsilon\\.com|sunnshele\\.com|pubadx\\.one|psegeevalrat\\.net/"],["jump/next.php"],["/previewcontent"],["lockr.so/subscriptions?source_page="],["","5"],["youtube"],["/pub\\.searchnova\\.net|\\?aID=/","1"],["/bit\\.ly|\\/link\\/.* _blank/"],["otnolatrnup.com"],["!multiup"],["/:\\/\\/r\\.mail\\.ru\\//"],["!namethatporn"],["notube.cc/p"],["notube.io/p"],["://notube.net/p/"],["notube.re/p"],["/\\/(tv|twotvs.|thretvs.)\\.php/"],["!dropbox.com"],["","10"],["rajadvt"],["passeura"],["get/?spot_id="],["/doubleclick\\.net|gemius\\.pl/"],["/about:blank|juicyads\\.com/"],["bbelements.com"],["/video.php"],["://shorte.be/"],["!/tempatwisata\\.pro|shortid/"],["!/sharing/link"],["forooqso.tv"],["adblock","1"],["chaturbate"],["/\\.(com|net)\\/4\\/|teraboxapp|momerybox/"],["affelseaeinera.org"],["!/vtube\\.network|vtplay\\.net|vtbe\\.net|vtube\\.to/","1"],["link"],["/include/redirect.php"],["!hubcloud.one"],["!yt1d.com"],[".info?tid="],["ad.ymcdn"],["!za.gl","10"],["!linkbulks.com"],["0","zikurat.media"],["stargate"],["help.mail.ru/mail/faq/adblock"]];
const run = function preventWindowOpen(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function preventWindowOpen(source) {
    var match = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "*";
    var delay = arguments.length > 2 ? arguments[2] : undefined;
    var replacement = arguments.length > 3 ? arguments[3] : undefined;
    var nativeOpen = window.open;
    var isNewSyntax = match !== "0" && match !== "1";
    var combineArgs = function combineArgs(url, args) {
      if (args && args.length > 0) {
        return `${url} ${args.join(" ")}`;
      }
      return url;
    };
    var oldOpenWrapper = function oldOpenWrapper(str) {
      match = Number(match) > 0;
      for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
        args[_key - 1] = arguments[_key];
      }
      if (!isValidStrPattern(delay)) {
        logMessage(source, `Invalid parameter: ${delay}`);
        return nativeOpen.apply(window, [ str, ...args ]);
      }
      var searchRegexp = toRegExp(delay);
      var argsToCheck = combineArgs(str, args);
      if (match !== searchRegexp.test(argsToCheck)) {
        return nativeOpen.apply(window, [ str, ...args ]);
      }
      hit(source);
      return handleOldReplacement(replacement);
    };
    var newOpenWrapper = function newOpenWrapper(url) {
      var shouldLog = replacement && replacement.includes("log");
      for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
        args[_key2 - 1] = arguments[_key2];
      }
      if (shouldLog) {
        var argsStr = args && args.length > 0 ? `, ${args.join(", ")}` : "";
        var message = `${url}${argsStr}`;
        logMessage(source, message, true);
        hit(source);
      }
      var shouldPrevent = false;
      if (match === "*") {
        shouldPrevent = true;
      } else if (isValidMatchStr(match)) {
        var {isInvertedMatch: isInvertedMatch, matchRegexp: matchRegexp} = parseMatchArg(match);
        var argsToCheck = combineArgs(url, args);
        shouldPrevent = matchRegexp.test(argsToCheck) !== isInvertedMatch;
      } else {
        logMessage(source, `Invalid parameter: ${match}`);
        shouldPrevent = false;
      }
      if (shouldPrevent) {
        var parsedDelay = parseInt(delay, 10);
        var result;
        if (nativeIsNaN(parsedDelay)) {
          result = noopNull();
        } else {
          var decoyArgs = {
            replacement: replacement,
            url: url,
            delay: parsedDelay
          };
          var decoy = createDecoy(decoyArgs);
          var popup = decoy.contentWindow;
          if (typeof popup === "object" && popup !== null) {
            Object.defineProperty(popup, "closed", {
              value: false
            });
            Object.defineProperty(popup, "opener", {
              value: window
            });
            Object.defineProperty(popup, "frameElement", {
              value: null
            });
          } else {
            var nativeGetter = decoy.contentWindow && decoy.contentWindow.get;
            Object.defineProperty(decoy, "contentWindow", {
              get: getPreventGetter(nativeGetter)
            });
            popup = decoy.contentWindow;
          }
          result = popup;
        }
        hit(source);
        return result;
      }
      return nativeOpen.apply(window, [ url, ...args ]);
    };
    window.open = isNewSyntax ? newOpenWrapper : oldOpenWrapper;
    window.open.toString = nativeOpen.toString.bind(nativeOpen);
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
  function isValidMatchStr(t) {
    var i = t;
    return null != t && t.startsWith("!") && (i = t.slice(1)), isValidStrPattern(i);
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
  function parseMatchArg(t) {
    var e = !!t && (null == t ? void 0 : t.startsWith("!")), a = e ? t.slice(1) : t;
    return {
      isInvertedMatch: e,
      matchRegexp: toRegExp(a),
      matchValue: a
    };
  }
  function handleOldReplacement(e) {
    var n;
    if (e) {
      if ("trueFunc" === e) n = trueFunc; else if (e.includes("=")) {
        if (e.startsWith("{") && e.endsWith("}")) {
          var t = e.slice(1, -1), u = substringBefore(t, "=");
          "noopFunc" === substringAfter(t, "=") && ((n = {})[u] = noopFunc);
        }
      }
    } else n = noopFunc;
    return n;
  }
  function createDecoy(e) {
    var t, r = function(e) {
      return e.Object = "data", e.Iframe = "src", e;
    }({}), {replacement: n, url: o, delay: a} = e;
    t = "obj" === n ? "object" : "iframe";
    var i = document.createElement(t);
    return i instanceof HTMLObjectElement ? i[r.Object] = o : i instanceof HTMLIFrameElement && (i[r.Iframe] = o), 
    i.style.setProperty("height", "1px", "important"), i.style.setProperty("position", "fixed", "important"), 
    i.style.setProperty("top", "-1px", "important"), i.style.setProperty("width", "1px", "important"), 
    document.body.appendChild(i), setTimeout((function() {
      return i.remove();
    }), 1e3 * a), i;
  }
  function getPreventGetter(n) {
    return function(t, e) {
      return (!e || "closed" !== e) && ("function" == typeof n ? noopFunc : e && t[e]);
    };
  }
  function noopNull() {
    return null;
  }
  function logMessage(e, o) {
    var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], a = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3], {name: n, verbose: g} = e;
    if (r || g) {
      var i = console.log;
      a ? i(`${n}: ${o}`) : Array.isArray(o) ? i(`${n}:`, ...o) : i(`${n}:`, o);
    }
  }
  function noopFunc() {}
  function trueFunc() {
    return true;
  }
  function substringBefore(r, n) {
    if (!r || false) return r;
    var e = r.indexOf(n);
    return e < 0 ? r : r.substring(0, e);
  }
  function substringAfter(n, r) {
    if (!n) return n;
    var t = n.indexOf(r);
    return t < 0 ? "" : n.substring(t + r.length);
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    preventWindowOpen.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "prevent-window-open", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
