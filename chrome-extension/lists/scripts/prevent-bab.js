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
const numbers = pickRules({"hosts":{"0mniscient.github.io":[0],"1000bit.it":[0],"11bit.co.in":[0],"173.249.49.204":[0],"217.16.188.246":[0],"2ix2.com":[0],"360haven.com":[0],"4download.net":[0],"4horlover.com":[0],"51sec.org":[0],"8tm.net":[0],"a2zapk.dev":[0],"acilissaati.com":[0],"ad-doge.com":[0],"ad4msan.win":[0],"adeth.cc":[0],"adnet.cash":[0],"adonisfansub.com":[0],"adslink.pw":[0],"aeroxplorer.com":[0],"afasiaarchzine.com":[0],"afly.pro":[0],"ak4ar.*":[0],"ak4eg.*":[0],"ak77now.pixnet.net":[0],"akenini.com":[0],"akoam.net":[0],"akoam.ws":[0],"akw.to":[0],"akwam.*":[0],"akwams.*":[0],"alexstuff.ru":[0],"alfaloji.org":[0],"allacronyms.com":[0],"allhomecinema.com":[0],"allkaicerteam.com":[0],"allvideos.me":[0],"alt-torrent.com":[0],"althub.club":[0],"amtonline.com.br":[0],"an1me.nl":[0],"android-zone.ws":[0],"androidaba.com":[0],"androidescomplicado.blogspot.com":[0],"androidrepublic.org":[0],"androidtunado.com.br":[0],"anime-king.com":[0],"anime-loads.org":[0],"anime-saikou.com":[0],"anime7.download":[0],"animesonline.cz":[0],"animeunity.it":[0],"animeunity.tv":[0],"animeuploader.com":[0],"animmex.net":[0],"anitube.*":[0],"anomize.xyz":[0],"anonymous-links.com":[0],"aphim.co":[0],"apkgezegeni.com":[0],"apkmb.com":[0],"apkmos.com":[0],"apnetv.co":[0],"apnetv.me":[0],"apnetv.tv":[0],"apptoko.com":[0],"appvn.com":[0],"aradramatv.co":[0],"aradramtv.com":[0],"arianatoday.net":[0],"arkforum.de":[0],"arrowos.net":[0],"articlesnew.com":[0],"ask4movie.*":[0],"assistir.*":[0],"ausbt.com.au":[0],"automobile-catalog.com":[0],"av-drive.blogspot.com":[0],"avarti.co.il":[0],"azsoft.*":[0],"bagi.co.in":[0],"baixedetudo.net.br":[0],"bax.tv":[0],"bbw-chan.nl":[0],"bdiptv.com":[0],"bdiptv.stream":[0],"belajarbro.id":[0],"belezaedieta.net":[0],"bellathorne.net":[0],"berryboot.alexgoldcheidt.com":[0],"best-shopme.com":[0],"bestcripto.xyz":[0],"beursig.com":[0],"bg-gledai.co":[0],"bg-gledai.live":[0],"bigbtc.win":[0],"bitcomarket.net":[0],"bitload.org":[0],"bittorrent.am":[0],"blisseyhusband.in":[0],"blockadblock.com":[0],"blog.krcesdev.com":[0],"blogthetech.com":[0],"bombuj.si":[0],"brfiles.com":[0],"british-birdsongs.uk":[0],"btc.ms":[0],"btc4free.site":[0],"btcnewz.com":[0],"buenamusica.com":[0],"business-credits.cc":[0],"business-mortgage.info":[0],"business-mortgage.pw":[0],"camwhores.co":[0],"canadapolicereport.ca":[0],"canalgx.fr":[0],"canlidershane.net":[0],"card.llsif.moe":[0],"cartoon.porn":[0],"casos-aislados.com":[0],"cazzette.com":[0],"cblink.crazyblog.in":[0],"chaturbate-video.xyz":[0],"cheaterboss.com":[0],"chiaseapk.com":[0],"chile-forum.ru":[0],"chimica-online.it":[0],"chloemoretz.org":[0],"claimfreecoins.io":[0],"claimlite.club":[0],"claimtrx.com":[0],"classic-retro-games.com":[0],"clik.pw":[0],"clk.asia":[0],"clk.ink":[0],"cm-pack.pl":[0],"cobachpl8.milaulas.com":[0],"coin-profits.xyz":[0],"coindice.win":[0],"coinkurier.de":[0],"coinles.com":[0],"coinpayz.xyz":[0],"colorspire.com":[0],"comptoir-hardware.com":[0],"computingforgeeks.com":[0],"connectwww.com":[0],"contract-miner.com":[0],"cooltamilhd.com":[0],"correotemporal.org":[0],"corvusrom.com":[0],"countrytabs.com":[0],"cours-de-droit.net":[0],"courseforfree.com":[0],"crackedvst.com":[0],"crazyblog.in":[0],"credits-loan.pw":[0],"crunchyscan.fr":[0],"cryptlife.com":[0],"cryptoaddicted.biz":[0],"cryptojunkie.net":[0],"cryptomoneyco.in":[0],"cryptorotator.website":[0],"cryptowidgets.net":[0],"csgo-ranks.com":[0],"csrevo.com":[0],"d-h.st":[0],"daemon-hentai.com":[0],"dajya-ranger.com":[0],"damasgate.com":[0],"damduck01.com":[0],"dangotoons.com":[0],"dash.hyzen-cloud.com":[0],"david-forum.de":[0],"davidgalaxia.com":[0],"dayoftheweek.org":[0],"dayzrp.com":[0],"ddmix.net":[0],"descargaranimes.net":[0],"descargaspcpro.net":[0],"desirecourse.com":[0],"desmoriders.it":[0],"devcourseweb.com":[0],"dirrrtyremixes.com":[0],"diudemy.com":[0],"djxmaza.in":[0],"dl.r3sub.com":[0],"doge.is":[0],"dogeclick.net":[0],"dogefaucet.com":[0],"dogestar.website":[0],"dolldivine.com":[0],"donghuanosekai.com":[0],"dopedgeeks.com":[0],"dostats.info":[0],"dota2freaks.com":[0],"dove-cameron.org":[0],"down.mdiaload.com":[0],"download.pixelexperience.org":[0],"downloadcursos.org":[0],"downloader.la":[0],"dpkghub.com":[0],"dream-sound.com":[0],"dreamcheeky.com":[0],"drrtyr.mx":[0],"dslr-forum.de":[0],"dual1080p.blogspot.com":[0],"dundi.it":[0],"dupedornot.com":[0],"durtypass.com":[0],"dzapk.com":[0],"e-dokument.org":[0],"ear-phone-review.com":[0],"easylife.tw":[0],"education-load.com":[0],"edusaguepa.milaulas.com":[0],"eduzabawy.com":[0],"edvok.com":[0],"egprices.com":[0],"egydead.com":[0],"eimusics.com":[0],"elamigosedition.com":[0],"eldaminger.blogspot.com":[0],"elearn.interviewgig.com":[0],"electrical4u.com":[0],"elitetunnel.com":[0],"emailtemporal.org":[0],"emoji.gg":[0],"enfermeria.gnomio.com":[0],"erai-raws.info":[0],"ero18.cc":[0],"erovoice.us":[0],"eroxia.com":[0],"eslwriting.org":[0],"eusouandroid.co":[0],"evolution-x.org":[0],"examsleague.co.in":[0],"executivetraveller.com":[0],"expresswords.xyz":[0],"ez3c.tw":[0],"f1countdown.com":[0],"famfonts.com":[0],"fast-down.com":[0],"fatcatslim.ru":[0],"faucet.gold":[0],"faucetbr.tk":[0],"faucetcrypto.com":[0],"fce365.info":[0],"feyorra.top":[0],"file-upload.com":[0],"filesharing.io":[0],"filmedonstage.com":[0],"findwords.info":[0],"fintel.io":[0],"firefiles.org":[0],"fizyka.org":[0],"flutenotes.ph":[0],"fm.solewe.com":[0],"fontyukle.net":[0],"forex-trnd.com":[0],"fortnitedb.com":[0],"forumcoin.win":[0],"forzearmate.eu":[0],"fotkaew.ru":[0],"fox-url.com":[0],"freeapps4y.blogspot.com":[0],"freebitcoin.win":[0],"freecourser.com":[0],"freecoursesite.com":[0],"freecourseweb.com":[0],"freedeepweb.blogspot.com":[0],"freemidi.org":[0],"freeomovie.to":[0],"freephonenum.com":[0],"freeshib.biz":[0],"freetimelearning.com":[0],"freetvall.com":[0],"freevipservers.net":[0],"freevstplugins.net":[0],"frendx.com":[0],"frkn64modding.com":[0],"fullmatchsports.cc":[0],"futlances.net":[0],"fzmovies.*":[0],"fzmovies.host":[0],"g-status.com":[0],"gainbtc.click":[0],"galaxy.gala100.net":[0],"gamebrew.org":[0],"gamecode.win":[0],"games-manuals.com":[0],"gametimers.it":[0],"gaming-tools.com":[0],"gamingforecast.com":[0],"gatevidyalay.com":[0],"gawbne.com":[0],"gay69.stream":[0],"gceguide.com":[0],"geekdrop.com":[0],"genshinnude.com":[0],"geojamal.com":[0],"geomedia.gala100.net":[0],"get-digital-help.com":[0],"getexploits.com":[0],"getfreesmsnumber.com":[0],"getpcapps.com":[0],"getpczone.com":[0],"givekey.ru":[0],"gledajcrtace.xyz":[0],"globalcryptopress.com":[0],"globalrph.com":[0],"globaltvapp.net":[0],"go-links.net":[0],"go4kora.com":[0],"goalpro-demo.blogspot.com":[0],"gobits.io":[0],"gofobo.com":[0],"gpucheck.com":[0],"grafixfather.com":[0],"graphicdesignresources.net":[0],"guiasaude.info":[0],"guncelakademi.com":[0],"gvmp.de":[0],"hackerbot.net":[0],"hakie.net":[0],"hala-tube.net":[0],"handydecor.com.vn":[0],"hashhackers.com":[0],"hatauzmani.com":[0],"havoc-os.com":[0],"hcdn.online":[0],"hdporncomics.com":[0],"hdturk.club":[0],"hengame.club":[0],"her-sey.net":[0],"herexxx.com":[0],"hexagame.io":[0],"heyapakabar.com":[0],"hhkungfu.tv":[0],"hisse.net":[0],"htnovo.net":[0],"hugo3c.tw":[0],"hunter.fm":[0],"iblitzmods.ru":[0],"ifate.com":[0],"ifdreamscametrue.com":[0],"ilcorsaroblu.org":[0],"illink.net":[0],"images4u.cc":[0],"imaginetricks.com":[0],"info-desk.co.za":[0],"infodifesa.it":[0],"informarea.it":[0],"informatikamu.id":[0],"informazionefiscale.it":[0],"insurancegold.in":[0],"intoupload.com":[0],"ioanbtc.com":[0],"ioscreator.com":[0],"iphonecake.com":[0],"iptunnels.com":[0],"iptv.allkaicerteam.com":[0],"isolaillyon.it":[0],"it-developer.in.ua":[0],"it-times.de":[0],"itechfever.com":[0],"itopmusic.com":[0],"itopmusic.org":[0],"jagledam.co":[0],"jagledam.com":[0],"jagoanssh.com":[0],"jaiefra.com":[0],"jav-asia.top":[0],"javadecompilers.com":[0],"javplayer.com":[0],"javstream.com":[0],"jcbtechno.com":[0],"jjcchh.com":[0],"jkwaveblog.com":[0],"jolygram.com":[0],"juba-get.com":[0],"justlightnovels.com":[0],"justnerd.it":[0],"k258059.net":[0],"kaamuu.com":[0],"kadal.club":[0],"kantotero.net":[0],"karanpc.com":[0],"karaoke-tutor.com":[0],"khelnow.com":[0],"khsm.io":[0],"kimchi.tv":[0],"kk665403.pixnet.net":[0],"knaqu.tv":[0],"kodi-tutorials.uk":[0],"kollhong.com":[0],"kpopstan.com":[0],"ktm2day.com":[0],"kubadownload.com":[0],"kuronotranslations.com":[0],"l2network.eu":[0],"lamitadmas1.net":[0],"langitfilm.*":[0],"larvelfaucet.com":[0],"lctutors.com.br":[0],"ldicas.com.br":[0],"lecturel.com":[0],"leechall.com":[0],"leechpremium.link":[0],"legendas.dev":[0],"legionscans.com":[0],"lik.cl":[0],"limontec.com":[0],"lingolex.com":[0],"link1s.*":[0],"linkjust.com":[0],"linkpoi.me":[0],"liodonwloads.blogspot.com":[0],"listenpersian.net":[0],"live90m.blogspot.com":[0],"livenewschat.eu":[0],"localizaagencia.com":[0],"lookimg.com":[0],"looptorrent.net":[0],"lowframe.com":[0],"ltc24.com":[0],"luckybits.io":[0],"lustich.de":[0],"lyricsongation.com":[0],"macappdownload.com":[0],"macbed.com":[0],"mackungfu.org":[0],"maclife.vn":[0],"macplanete.com":[0],"magesy.download":[0],"magesypro.com":[0],"majesy.com":[0],"makemehost.com":[0],"manjaro.pl":[0],"mariouniverse.com":[0],"maritimeherald.com":[0],"masonlar.org":[0],"massivetechinterview.blogspot.com":[0],"mcmfaucets.xyz":[0],"mcoc-guide.blogspot.co.uk":[0],"mcoc-guide.blogspot.com":[0],"mcoc-guide.blogspot.in":[0],"medicalopium.blogspot.com.br":[0],"mega-p2p.net":[0],"melissabenoist.com.br":[0],"memexcomputer.it":[0],"memoriadatv.com":[0],"mertcangokgoz.com":[0],"messitv.net":[0],"mgkomik.com":[0],"michezoafrika.com":[0],"midnightchannel.net":[0],"milanworld.net":[0],"milaulas.com":[0],"minhaoperadora.com.br":[0],"mintik.com":[0],"miscellaneous-c.blogspot.com":[0],"mixmods.com.br":[0],"mmo-population.com":[0],"mobiletvshows.site":[0],"modekoninginmaxima.nl":[0],"mondainai.moe":[0],"money.it":[0],"mp4upload.com":[0],"mrhowtosay.com":[0],"msfsaddon.com":[0],"msguides.com":[0],"muchfriends.com":[0],"multiclaim.net":[0],"multifaucet.org":[0],"multirecommend.com":[0],"museum-29.dajya-ranger.com":[0],"myfirstname.rocks":[0],"myfree-tivi.com":[0],"mygoodstream.pw":[0],"myicloud.info":[0],"myip.ms":[0],"myshrinker.com":[0],"myuploadedpremium.de":[0],"myxclip.com":[0],"nartag.com":[0],"natationpourtous.com":[0],"navigaweb.net":[0],"navratdoreality.cz":[0],"nekomeowmeow.com":[0],"nerdmaldito.com":[0],"nevcoins.club":[0],"nfhost.me":[0],"ngolos.com":[0],"nibbits.com":[0],"nmac.to":[0],"nnaa66.xyz":[0],"nodo313.net":[0],"noobslab.com":[0],"notepad.pw":[0],"nousdecor.com":[0],"novelgo.id":[0],"nrpla.de":[0],"nu6i-bg-net.com":[0],"nyaa.net":[0],"obengplus.com":[0],"objectivequiz.com":[0],"oddee.com":[0],"oemdtc.com":[0],"ogznet.com":[0],"oldskool.vip":[0],"olodesi.com":[0],"olympine.com":[0],"omgexploits.com":[0],"omglyrics.com":[0],"onargo.com":[0],"onehack.us":[0],"oneload.co":[0],"onepiece-streaming.co":[0],"onifile.com":[0],"onlinecoursebay.com":[0],"onlinevideoconverter.com":[0],"ontools.net":[0],"opendrive.online":[0],"openelec.tv":[0],"osuskins.net":[0],"ourcoincash.xyz":[0],"ovagames.com":[0],"ownhax.com":[0],"oxanime.com":[0],"pallok.com":[0],"pasend.*":[0],"paste.happy2hub.net":[0],"pastpapers.papacambridge.com":[0],"pasty.link":[0],"patchedfiles.com":[0],"pensionioggi.it":[0],"pes-patch.com":[0],"peytonlist.ru":[0],"photoshop-kopona.com":[0],"pipocas.tv":[0],"playit.ch":[0],"pobierzgrepc.com":[0],"pokexgames-tutoriais.blogspot.com":[0],"ponselharian.com":[0],"pornbimbo.com":[0],"porndish.com":[0],"porngun.net":[0],"portable4pc.com":[0],"premiumproxy.net":[0],"prgwonders.blogspot.com":[0],"primeos.in":[0],"profhalazayed.gnomio.com":[0],"promipool.com":[0],"promipool.de":[0],"promo-visits.site":[0],"properhacks.weebly.com":[0],"protestia.com":[0],"proviralhost.com":[0],"prueba.pixelshost.com":[0],"qmaths.in":[0],"quaanhdaocuteo.com":[0],"queenfaucet.website":[0],"quicasting.it":[0],"r34anim.com":[0],"racevpn.com":[0],"rahim-soft.com":[0],"railpictures.net":[0],"rangdhanu.live":[0],"raphsonbd.com":[0],"reactgo.com":[0],"readcomicsonline.ru":[0],"realkana.com":[0],"realmofdarkness.net":[0],"receivetxt.com":[0],"relmz.io":[0],"remix.es":[0],"repo.hackyouriphone.org":[0],"restorbio.com":[0],"robloxaltgen.com":[0],"rulesofcheaters.net":[0],"rumushitung.com":[0],"s0ft4pc.com":[0],"sabishiidesu.com":[0],"sadeempc.com":[0],"safetxt.net":[0],"samapkstore.com":[0],"sankakucomplex.com":[0],"santoinferninho.com":[0],"sapixcraft.com":[0],"sarapbabe.com":[0],"sarapbeh.com":[0],"sat-universe.com":[0],"satoshilabs.net":[0],"satoshiquiz.com":[0],"scambieuropei.info":[0],"script-stack.com":[0],"scubidu.eu":[0],"secretsdeepweb.blogspot.com":[0],"seirsanduk.online":[0],"seirsanduk.us":[0],"sektedoujin.club":[0],"senpa.io":[0],"sequencecard.xyz":[0],"series-streaminghd.com":[0],"sgpics.net":[0],"shadowmangas.com":[0],"sharejunction.com":[0],"sharing.wtf":[0],"shirainime.com":[0],"shoppinglys.blogspot.com":[0],"shorterall.com":[0],"shrink.*":[0],"significatocanzoni.it":[0],"silenthub.net":[0],"sinepinoy.net":[0],"skincarie.com":[0],"sklinkstech.blogspot.com":[0],"skmedix.pl":[0],"skycloud-exploit.weebly.com":[0],"slink.bid":[0],"sm.ms":[0],"smashresume.com":[0],"smscodeonline.com":[0],"smslisten.com":[0],"smsnumbersonline.com":[0],"snowfiles.com":[0],"sobootlogo.blogspot.com":[0],"sofiotheque.info":[0],"sombex.com":[0],"sopasti.com":[0],"sorcerers.net":[0],"sozcukbul.com":[0],"sportsvideo.net":[0],"staaker.com":[0],"startseite.to":[0],"steamid.eu":[0],"steamid.uk":[0],"stfly.io":[0],"stfly.me":[0],"stream4free.live":[0],"streamlord.com":[0],"studydhaba.com":[0],"submitclimb.com":[0],"sukkisukki.com":[0],"super-ethanol.com":[0],"superiorwallpapers.com":[0],"superyachtfan.com":[0],"syriancivilwarmap.com":[0],"tboost.xyz":[0],"teamos.xyz":[0],"teamxnovel.com":[0],"tech-zealots.com":[0],"techdracula.com":[0],"techmazza.com":[0],"technisches-zeichnen.net":[0],"techposts.org":[0],"techreviewpro.com":[0],"techrrival.com":[0],"techtunes.co":[0],"techtunes.com.bd":[0],"techzac.com":[0],"tekfiz.com":[0],"teknolojiprojeleri.com":[0],"teledyski.info":[0],"telepisodes.org":[0],"tempmail.ninja":[0],"tempmailpro.net":[0],"tercihiniyap.net":[0],"text2voice.org":[0],"textmechanic.com":[0],"tezgoal.com":[0],"thefightingcock.co.uk":[0],"thegoneapp.com":[0],"thememazing.com":[0],"themeparktourist.com":[0],"themeslide.com":[0],"theseotools.net":[0],"thewpclub.net":[0],"thizissam.in":[0],"thoptv.net":[0],"thuglink.com":[0],"thuthuatjb.com":[0],"tibiabr.com":[0],"tibiawiki.com.br":[0],"tinytranslation.xyz":[0],"tionghoa.info":[0],"todoseriales1.blogspot.com":[0],"todotech20.com":[0],"tohax.com":[0],"topzone.lt":[0],"torrent9.uno":[0],"translations.gocreateme.com":[0],"trekbbs.com":[0],"tricksbest.com":[0],"tritinia.com":[0],"tron-free.com":[0],"tsd.mdn.world":[0],"ttorial.com":[0],"ttsfree.com":[0],"ttsmp3.com":[0],"tubeland.site":[0],"tunovelaligera.com":[0],"turiver.com":[0],"turkdown.com":[0],"turknova.net":[0],"tutflix.org":[0],"tutoriaux-excalibur.com":[0],"tutsnode.net":[0],"tvfree.me":[0],"tvseries.in":[0],"tvshows4mobile.com":[0],"tw-hkt.blogspot.com":[0],"two.re":[0],"txori.com":[0],"typingtestnow.com":[0],"unfriend-app.com":[0],"unity3diy.blogspot.com":[0],"updatesmarugujarat.in":[0],"uploadrar.com":[0],"uploadshare.net":[0],"uppit.com":[0],"uragongaming.blogspot.com":[0],"urbharat.xyz":[0],"url.urlaubspartner.net":[0],"uruploads.com":[0],"usefuldiy.com":[0],"utmn.gnomio.com":[0],"venipa.net":[0],"verteleseriesonline.com":[0],"videoadept.com":[0],"videoo.info":[0],"vidlii.com":[0],"viefaucet.com":[0],"vintagewinepicks.blogspot.com":[0],"visitmama.com":[0],"vivereurbino.it":[0],"vnhax.com":[0],"vortez.net":[0],"voyeur-house.fun":[0],"voyeurhouse.life":[0],"vpnjantit.com":[0],"vsthouse.ru":[0],"vstx.ru":[0],"vsx.pl":[0],"vviruslove.com":[0],"waccoe.com":[0],"wakfutemporada2subs.blogspot.com":[0],"wallpaper-house.com":[0],"wallpaperenginefree.com":[0],"wallpapermania.eu":[0],"wallpaperwaifu.com":[0],"watchcastleonline.com":[0],"watchdoctorwhoonline.com":[0],"watcheverybodylovesraymond.com":[0],"watchmalcolminthemiddle.com":[0],"watchparksandrecreation.net":[0],"watchpsychonline.net":[0],"watchsuitsonline.net":[0],"watchtwoandahalfmenonline.com":[0],"webassistanceita.com":[0],"webcache.googleusercontent.com":[0],"webforefront.com":[0],"webtvhd.com":[0],"weviral.org":[0],"whackit.co":[0],"wikihandbk.com":[0],"wikitechy.com":[0],"windowsbulletin.com":[0],"wizblog.it":[0],"wizblogger.com":[0],"wouterplanet.com":[0],"wowclassicbis.com":[0],"wowebook.org":[0],"wroffle.com":[0],"wuyong.fun":[0],"xanimehub.com":[0],"xboxforum.pl":[0],"xda-developers-android.blogspot.com":[0],"xia1ge.com":[0],"xmod.in":[0],"xn--80abmrinidrghe0b8e.xn--p1ai":[0],"xn--mgba7fjn.*":[0],"xploit.ink":[0],"xproxxx.org":[0],"xxxdao.com":[0],"yannik.biz":[0],"yourlifeupdated.net":[0],"yoursavegames.com":[0],"zeusnews.it":[0],"ziperto.com":[0],"znaki.vxm.pl":[0],"zonegfx.com":[0],"zoom-link.com":[0]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [[]];
const run = function preventBab(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function preventBab(source) {
    var nativeSetTimeout = window.setTimeout;
    var babRegex = /\.bab_elementid.$/;
    var timeoutWrapper = function timeoutWrapper(callback) {
      if (typeof callback !== "string" || !babRegex.test(callback)) {
        for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
          args[_key - 1] = arguments[_key];
        }
        return nativeSetTimeout.apply(window, [ callback, ...args ]);
      }
      hit(source);
    };
    window.setTimeout = timeoutWrapper;
    var signatures = [ [ "blockadblock" ], [ "babasbm" ], [ /getItem\('babn'\)/ ], [ "getElementById", "String.fromCharCode", "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", "charAt", "DOMContentLoaded", "AdBlock", "addEventListener", "doScroll", "fromCharCode", "<<2|r>>4", "sessionStorage", "clientWidth", "localStorage", "Math", "random" ] ];
    var check = function check(str) {
      if (typeof str !== "string") {
        return false;
      }
      for (var i = 0; i < signatures.length; i += 1) {
        var tokens = signatures[i];
        var match = 0;
        for (var j = 0; j < tokens.length; j += 1) {
          var token = tokens[j];
          var found = token instanceof RegExp ? token.test(str) : str.includes(token);
          if (found) {
            match += 1;
          }
        }
        if (match / tokens.length >= .8) {
          return true;
        }
      }
      return false;
    };
    var nativeEval = window.eval;
    var evalWrapper = function evalWrapper(str) {
      if (!check(str)) {
        return nativeEval(str);
      }
      hit(source);
      var bodyEl = document.body;
      if (bodyEl) {
        bodyEl.style.removeProperty("visibility");
      }
      var el = document.getElementById("babasbmsgx");
      if (el) {
        el.parentNode.removeChild(el);
      }
    };
    window.eval = evalWrapper.bind(window);
    window.eval.toString = nativeEval.toString.bind(nativeEval);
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
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    preventBab.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "prevent-bab", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
