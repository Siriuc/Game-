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
const numbers = pickRules({"hosts":{"10.com.au":[0,1],"1025kiss.com":[2],"1027kord.com":[2],"1037theloon.com":[2],"103gbfrocks.com":[2],"103kkcn.com":[2],"1057crushfm.com":[2],"1057thehawk.com":[2],"1057thexrocks.com":[2],"1061evansville.com":[2],"1063cowboycountry.com":[2],"1063thebuzz.com":[2],"1075zoofm.com":[2],"1079ishot.com":[2],"10play.com.au":[1],"13tv.co.il":[3],"1minx.com":[2],"1movierulzhd.*":[2],"2minx.com":[2],"2wheelslife.com":[4],"321movies.xyz":[5],"3dtuning.com":[6],"3minx.com":[2],"4fuk.me":[2],"4up.pics":[2],"555fap.com":[2],"6d6f.com":[2],"929nin.com":[2],"929thebull.com":[2],"943thepoint.com":[2],"943thex.com":[2],"963theblaze.com":[2],"96xrocks.com":[2],"973rivercountry.com":[2],"973thedawg.com":[2],"975kgkl.com":[2],"979kickfm.com":[2],"97rockonline.com":[2],"983thesnake.com":[2],"98country.com":[2],"999ktdy.com":[2],"999thepoint.com":[2],"abda3.xyz":[2],"abs-cbn.com":[3],"ad-maven.com":[7],"adex.network":[8],"adslink.pw":[9],"aerospacenotes.com":[2],"ai18.pics":[2],"ajdown.space":[10],"albkinema.in":[2],"allinoneblog.duckdns.org":[9],"ammanpatro.in":[2],"amritadrino.com":[2],"androidecuatoriano.xyz":[2],"anime-jav.com":[2],"animix.lol":[3],"anobii.com":[0],"apasih.my.id":[2],"apkandroidhub.in":[2],"apkhosto.com":[2],"apkmoddone.com":[11],"app.khaddavi.net":[9],"arabic-for-nerds.com":[12],"arahcloud.com":[2],"arahtekno.com":[9],"arceusxdownload.com":[2],"archivebate.com":[2],"archivebate.live":[2],"arhplyrics.in":[2],"aruble.net":[13],"aryplus.tv":[14],"asianporn.li":[2],"asiaon.top":[15],"askpaccosi.com":[2],"audiostereo.pl":[2],"automap.it":[2],"automoto.it":[2],"autopareri.com":[2],"autorisuchna.in":[2],"av-th.xyz":[2],"avdbapi.com":[16],"aznude.com":[17],"azrotv.com":[18],"balkantelevizija.net":[9],"banana1015.com":[2],"bananastreet.ru":[19],"bazigarkingyoutube.blogspot.com":[2],"be7alat.site":[0],"beatsnoop.com":[2],"bedrat.xyz":[2],"beelink.pro":[2],"bembed.net":[20],"benacer-techpro.com":[2],"betrugsalarm.com":[2],"bhojpuritop.in":[2],"bigbuttshub2.top":[21,22],"bigbuttshubvideos.com":[21,22],"bigfrog104.com":[2],"biletomat.pl":[2],"billingsmix.com":[2],"bizjournals.com":[0,23],"biznesradar.pl":[2],"blackwidof.org":[2],"blakefm.com":[2],"blog.nationapk.com":[2],"bold.dk":[24],"bombuj.si":[2],"bongguider.com":[2],"bookoflists.pl":[2],"books-lib.net":[2],"bozemanskissfm.com":[2],"breatheheavy.com":[2],"bt.dk":[25],"business-standard.com":[3],"businessnews-nigeria.com":[2],"calculator-online.net":[26],"calibercorner.com":[2],"camsrip.com":[2],"canirunthegame.com":[2],"catcountry1073.com":[2],"cboxera.com":[2],"cc.com":[27],"cdnmovies-stream.online":[28],"cety.app":[2],"cheapou.site":[0],"cheater.ninja":[2],"chinese-pics.com":[2],"chinese-pics.vip":[2],"cinedesi.in":[2],"cinehd.app":[0,29],"ckk.ai":[2],"claimcoin.in":[30],"classace.io":[31],"classicrock1051.com":[2],"cloudfam.io":[0,32],"club937.com":[2],"cn-av.com":[2],"cnpics.org":[2],"cnxx.me":[2],"cnxxx.org":[9],"codingnepalweb.com":[2],"coin-free.com":[2],"comidoc.net":[3],"cosplay-xxx.com":[2],"cosplay18.pics":[2],"cosplaytele.vip":[2],"cozadzien.pl":[2],"cutnet.net":[2],"cuttlinks.com":[2],"cuttty.com":[21,2,33],"cuttyy.com":[2],"cutyion.com":[2],"cutynow.com":[2],"cyberlynews.com":[2],"dailyboulder.com":[2],"darkarmy.eu.org":[34],"datapendidikan.com":[21,22],"day4news.com":[2],"dessi.io":[2],"devuploads.com":[35],"digworm.io":[36],"djstar.in":[2],"djxmaza.in":[37],"dl4all.online":[0],"docsach24.co":[2],"downev.com":[2],"dramaflix.cc":[9],"dreamrealitytuition.com":[2],"dropymail.com":[2],"dtf.ru":[38],"easyocrconverter.com":[3],"edukacjakrytyczna.pl":[2],"edukasicampus.net":[2],"edumailfree.com":[2],"efootballdb.com":[3],"egy-best.site":[2],"egybest.fun":[2],"egybist.online":[2],"egybist.site":[2],"elahmad.org":[39],"elbadr.xyz":[2],"elitebabes.com":[2],"elktob.online":[40],"embed.viaplay.com":[41],"embed.wcostream.com":[42],"embedv.net":[20],"emxaw.com":[2],"en-thunderscans.com":[43],"eshentai.tv":[2],"euskalnews.tv":[44,2],"evaki.fun":[7],"eventiavversinews.it":[44,2],"evernia.site":[2],"exe-links.com":[2],"exe-urls.com":[2],"exeygo.com":[0,21],"exnion.com":[2],"exuce.com":[2],"f1livegp.me":[45],"f4scdn.com":[2],"f4splay.vip":[2],"facciabuco.com":[46],"fakta.id":[21,22],"falpus.com":[47],"fastssh.com":[48],"faucetcrypto.com":[49],"fc-lc.xyz":[2],"fc2ppv.*":[2],"fc2ppv.me":[2],"fc2ppv.stream":[2],"fetchpik.com":[2],"ff14-tools.com":[50],"fikfok.net":[2],"filexstream.sujanbotx.workers.dev":[51],"filydot.fun":[2],"finance240.com":[4],"financekami.com":[2],"fitnessplanss.com":[52],"flcity.site":[2],"flixbaba.com":[3],"flixscans.*":[2],"flyfile.app":[9],"fooak.com":[47],"forge.plebmasters.de":[53],"forgee.xyz":[0],"forplayx.ink":[2],"forum.cstalking.tv":[54],"fplstatistics.com":[2],"freemodels.pro":[9],"freewsad.com":[2],"fromfahad.com":[2],"ftuapps.dev":[2],"gadialert.in":[2],"gadix.in":[2],"game3rb.com":[55],"gamecatandmouse.netlify.app":[2],"gameflare.cam":[0],"gamehub.cam":[0],"gameissue05.blogspot.com":[2],"gameland.click":[0],"gamesera.online":[0],"gamevault.cam":[0],"garoetpos.com":[2],"gator995.com":[2],"gaystream.click":[56],"general24news.in":[2],"getexploits.com":[4],"getintoway.com":[2],"getpaidtowritearticle.com":[2],"giornaledibrescia.it":[3],"gnaija.net":[9],"go-streamer.net":[20],"gocmod.com":[2],"gofile.download":[2],"googledrivelinks.com":[2],"gooltok.com":[2],"gorecenter.com":[2],"gpudrops.com":[2],"gulftech.live":[0],"guruhitech.com":[2],"haaretz.com":[2],"hackr.io":[2],"hanime.xxx":[57],"hawsa.site":[0],"hax.co.id":[9],"health.bgmiproconfig.com":[2],"health.blueridgegeorgia.us":[2],"health.gujaratcareerhub.in":[2],"health.sarkarijobinformation.com":[2],"health.wikizinsider.online":[2],"heavy.com":[2],"hegra.cam":[0],"hegry.site":[0],"hentai-manga.org":[2],"hentai-sub.com":[2],"hentai.guru":[57],"hentai4f.com":[2],"hentaicovid.com":[2],"hentaicovid.org":[2],"hentaicovid.vip":[2],"hentaigasm.com":[58],"hentaihaven.com":[59],"hentaihaven.online":[59],"hentaihaven.vip":[57],"hentaihaven.xxx":[60,61],"hentaihd.net":[9],"hentaimama.tv":[59],"hentaixnx.com":[2],"hexanaut.io":[62],"hicalc.com":[2],"hidencloud.com":[63],"highway989.com":[2],"hindi.sarkarijobinformation.com":[2],"hiraethtranslation.com":[2],"hitbits.io":[2],"hmanga.world":[0],"hogtiehub.com":[64],"home.wblaxmibhandar.com":[2],"hostmath.com":[2],"howdy.id":[65],"htmlgames.website":[2],"hubermantranscripts.com":[3],"hydrogen.lat":[66],"ibmmainframes.com":[2],"iconmonstr.com":[2],"idol69.net":[2],"iegybest.club":[2],"igay69.com":[67],"ijvam.com":[2],"imagetotext.io":[2],"imgo.info":[9],"incredibox.com":[2],"india.bgmiproconfig.com":[2],"india.ctfest.org":[2],"india.gujaratcareerhub.in":[2],"india.hindivigyan.in":[2],"india.livegaminghub.com":[2],"india.newsguides.in":[2],"india.reportmarathi.in":[2],"india.sharpexamz.in":[2],"india.studentshelp.in":[2],"infortechno.com":[2],"inklix.com":[2],"insurance.tempatwisata.pro":[21,22],"interestingengineering.com":[3],"investguiding-com.custommapposter.com":[9],"investing.com":[5,68],"investmap.pl":[69],"ipacrack.com":[70],"ipalibrary.me":[71,72],"iqmastered.com":[2],"isi7.net":[2],"javball.com":[2],"javbee.*":[2],"javct.net":[2],"javsunday.com":[2],"javtele.net":[2],"javtele.org":[2],"jixo.online":[2],"jobjankari.online":[2],"joyarcade.cam":[0],"juba-get.com":[2],"k2radio.com":[2],"k945.com":[2],"k96fm.com":[2],"k99.com":[2],"ka3boly.site":[0],"kaipkada.lt":[9],"kalosha.site":[0],"kapang.com":[2],"karanpc.com":[2],"katsfm.com":[2],"kbat.com":[2],"kbjfree.com":[0,73],"kctr.com":[2],"keanradio.com":[2],"ketubanjiwa.com":[2],"keyguardian.org":[3],"keyj.com":[2],"keyrblx.com":[74],"keyw.com":[2],"kezj.com":[2],"kffm.com":[2],"kfmx.com":[2],"kfox95.com":[2],"kicks105.com":[2],"kin8-av.com":[2],"kissanime.co":[2],"kissanime.com.ru":[2],"kissanime.is":[2],"kissanime.sx":[2],"kisscasper.com":[2],"kisselpaso.com":[2],"kissfm969.com":[2],"kissjav.*":[2],"kixs.com":[2],"kkcb.com":[2],"kkyr.com":[2],"klaq.com":[2],"klaw.com":[2],"klubtejano.com":[2],"kmhk.com":[2],"knue.com":[2],"kodibeginner.com":[9],"koel.com":[2],"kowb1290.com":[2],"kqbr.com":[2],"kqvt.com":[2],"kr-av.com":[2],"krosno112.pl":[2],"kxkx.com":[2],"kygl.com":[2],"kyssfm.com":[2],"leaguegaming.com":[9],"leakshaven.com":[2],"leechpremium.link":[2],"lelmak.com":[2],"lenouvelliste.com":[2],"lewd.ninja":[75],"lib-books.com":[2],"limpaso.com":[76],"linea.io":[2],"links.lootlabs.gg":[9],"listeamed.net":[20,56],"listvpn.net":[2],"live-tv-channels.org":[2],"live-xo.lovable.app":[0],"livehindustan.com":[2],"lockr.so":[77],"loiz.store":[2],"lonestar1023.com":[2],"loot-link.com":[2],"loot-links.com":[2],"lootdest.com":[2],"lootdest.org":[2],"lootlink.org":[2],"lootlinks.co":[2],"loudwire.com":[2],"luchaonline.com":[18],"mac2sell.net":[31],"mad4wheels.com":[78],"maftou7.site":[0],"magesy.blog":[2],"magesy.download":[2],"magesy.pro":[2],"magesypro.com":[2],"main.24jobalert.com":[2],"main.wblaxmibhandar.com":[2],"mal3oub.site":[0],"manga18fx.com":[79],"mangoai.co":[3],"manhuarmmtl.com":[80],"mar3a.site":[0],"marathivacancy.com":[2],"marcmello.site":[0],"marshoush.site":[0],"mastaba.site":[0],"maxcheaters.com":[2],"mbjremix.com":[2],"media.cms.markiza.sk":[57],"mega4upload.net":[81],"megane.com.pl":[9],"metrolagu.cam":[2],"migration.cam":[0],"minorpatch.com":[2],"missavtv.com":[3],"mix108.com":[2],"mix925abilene.com":[2],"mix931fm.com":[2],"mix949.com":[2],"mix957gr.com":[2],"mixrootmod.com":[82],"mixrootmods.com":[2],"mjakmalopolska.pl":[2],"mmorpg.org.pl":[83],"mmsmasala.com":[2],"mmsmasala27.com":[9],"monafes.site":[0],"moovitapp.com":[84],"moshakes.site":[0],"mrgec.com":[2],"msfsaddon.com":[9],"mtg-print.com":[2],"mtv.co.uk":[27],"mtv.de":[27],"mtv.it":[27],"mtvema.com":[27],"muhager.site":[0],"my1035.com":[2],"myaew.com":[27],"mychannel957.com":[2],"mycountry955.com":[2],"mykisscountry937.com":[2],"myupload.us":[9],"nabzclan.vip":[2],"nafezly.com":[2],"nasdaqfutures.org":[85],"ncaa.com":[9],"net4you.xyz":[2],"news-724.com":[2],"newson.us":[2],"nick.com":[27],"nickjr.com":[27],"nohat.cc":[2],"norwaywebcam.com":[27],"nova.cz":[57],"now.gg":[2],"now.us":[2],"nowinypolnocne.pl":[2],"odsluchane.eu":[2],"offidocs.com":[2],"ofre15.online":[0],"ofreok.online":[0],"okpeliz.com":[2],"olarila.com":[9],"oldroms.com":[2],"ondemandkorea.com":[86],"onehack.us":[2],"onejailbreak.com":[2],"oneslidephotography.com":[2],"ontools.net":[87],"onworks.net":[18,88],"orbispatches.com":[89],"otlinks.xyz":[2],"ovabee.com":[2],"ozulscans.com":[90],"packers.com":[91],"paketmu.com":[2],"pandadevelopment.net":[2],"pearos.xyz":[92],"pentafaucet.com":[2],"phimlongtieng.net":[2],"pig69.*":[2],"pig69.com":[2],"pig69.vip":[2],"pistona.xyz":[20],"play.nova.bg":[93],"playarena.cam":[0],"player.pl":[94],"plex.tv":[95],"png.is":[2],"poophd.video-src.com":[96],"popcrush.com":[2],"porn-pig.com":[2],"porn4f.com":[2],"porn4f.org":[2,9],"portable4pc.com":[2],"power1029noco.com":[2],"power959.com":[2],"prepostseo.com":[97],"procinehub.com":[2],"programmingeeksclub.com":[2],"przegladpiaseczynski.pl":[2],"psd.world":[2],"puregirl.tv":[21],"pzonehd.com":[98],"q103albany.com":[2],"q1077.com":[2],"qasimtricks.com":[2],"quackr.io":[99,2],"radiotczew.pl":[2],"raftarsamachar.in":[2],"rajsayt.xyz":[2],"ranoz.gg":[100],"raportwarszawski.pl":[2],"regenzi.site":[0],"rendimentibtp.it":[2],"replica-watch.info":[2],"resulthubdtu.com":[4],"reviewhub.vip":[0],"reviewpalace.net":[0],"river967.com":[2],"rock967online.com":[2],"rscripts.net":[101],"s-porn.com":[2],"s0ft4pc.com":[2],"safary.site":[0],"satkurier.pl":[102],"satoshilabs.net":[2],"scamdoc.com":[2],"scamtel.com":[2],"scamwatcher.com":[2],"segurosdevida.site":[2],"senest.dk":[2],"shaalaa.com":[3],"shabory.site":[0],"shahid.mbc.net":[103],"shallal.site":[0],"sharedwebs.com":[52],"shentai-anime.com":[2],"shojoscans.com":[43],"simplebits.io":[2,104],"simpmusic.org":[2,105,106,107,108],"sitelike.org":[6],"skycall.online":[2],"skym3u.top":[2],"slashdot.org":[109],"slink.bid":[2],"smallseotools.com":[110,2],"smartworld.it":[111],"snapwordz.com":[2],"soccerstreams-100.tv":[31],"sojo1049.com":[2],"soranews24.com":[112],"southpark.*":[27],"southparkstudios.*":[27],"spatsify.com":[2],"sportnews.to":[7],"sportsbite.*":[113],"sportsbite.lol":[113],"sportsbite.org":[113],"sportshub.to":[7],"sshkit.com":[65],"store.asus.com":[92],"stream.offidocs.com":[88],"streamup.ws":[114],"strimov.site":[2],"strmup.*":[114],"studybullet.com":[44,2],"suikora.com":[115],"supermarches.ca":[2],"sweetie-fox.com":[2],"swipeto.pl":[2],"tab-maker.com":[116],"talksport.com":[9],"tarnowska.tv":[2],"teatmik.ee":[2],"techacrobat.com":[6,117],"techiesavi.com":[2],"techland.live":[0],"technofino.in":[2],"techplanet.cam":[0],"tejtime24.com":[2],"telewizjagorzow.pl":[2],"telsu.fi":[118],"temp-mail.lol":[48],"tempatwisata.pro":[2],"tempinbox.xyz":[9],"tempmaile.me":[2],"tempsmss.com":[2],"tempumail.com":[2],"testadmit.com":[2],"textcleaner.net":[2],"textreverse.com":[119],"texturecan.com":[2],"the-sun.com":[9],"themarker.com":[2],"thescottishsun.co.uk":[9],"thesun.co.uk":[9],"thesun.ie":[9],"thichcode.net":[2],"thingiverse.com":[3],"tioplayer.com":[20],"tipranks.com":[2],"tmailor.com":[2],"toeflmocks.com":[2],"topbubbleindex.com":[2],"topliker.net":[2],"topshare.in":[2],"totalcalc.com":[2],"trackid.net":[3],"tradingref.com":[0,120],"truffeonline.com":[2],"tubeload.co":[2],"tubitv.com":[121],"tutorial.siberuang.com":[2],"tuttoandroid.net":[2],"tvbanywherena.com":[27],"tvn24.pl":[122,94],"tvp.info":[2],"tvp.pl":[2],"tvpparlament.pl":[2],"tvswietokrzyska.pl":[2],"u.co.uk":[123],"ufacw.com":[2],"uflash.tv":[124],"uktvplay.co.uk":[123],"uktvplay.uktv.co.uk":[123],"ultimateclassicrock.com":[2],"unicorn.asso.eu.org":[0],"uniquestream.net":[125],"unitystr.com":[18],"updown.fun":[2],"upfiles.app":[47],"upfilesgo.com":[21,47],"uploadhub.dad":[2],"upshrink.com":[2],"uptoplay.net":[18],"urlcut.ninja":[2],"urlwebsite.com":[21,22],"us103.com":[2],"userupload.*":[2],"uservideo.xyz":[27],"v.thetch.in":[2],"v6embed.xyz":[20],"vebma.com":[2],"vembed.net":[20],"vgembed.com":[20],"vgfplay.xyz":[20],"vh1.com":[126],"vicksburgnews.com":[6],"vid-guard.com":[20],"vidbox.*":[0],"vidbox.vc":[0],"vidmoly.biz":[127],"vidmoly.me":[127],"vidmoly.net":[127],"vidmoly.org":[127],"vidmoly.to":[127],"vidsonic.net":[9],"viduyy.com":[21],"vikatan.com":[2],"vinstartheme.com":[2],"visalist.io":[2],"vk.com":[128],"vlxy.org":[129],"vn.trueid.net":[3],"vod.pl":[94],"vods.tv":[3],"vtvgiaitri.vn":[3],"vwforum.ro":[2],"vyce.cloud":[130],"walitex.com":[9],"watch.evod.co.za":[3],"watch.plex.tv":[131],"watchnow7.space":[2],"wbkr.com":[2],"wbnq.com":[2],"web.quizrent.com":[2],"web.wblaxmibhandar.com":[2],"webmail.email.it":[2],"weshare.is":[31,2],"wgna.com":[2],"wgrd.com":[2],"whatsafterthemovie.com":[2],"win7simu.visnalize.com":[9],"wingeno.org":[2],"winshell.org":[2],"wisw.online":[2],"wkdq.com":[2],"woiden.id":[3],"work.ink":[132],"wouterplanet.com":[133],"www.msn.com":[134],"wyrk.com":[2],"xagemode.com":[9],"xcamcovid.com":[2],"xlcountry.com":[2],"xstream.top":[9],"xxlmag.com":[9],"xxpics.org":[2],"y95country.com":[2],"ytapi.cc":[2],"yvid.ru":[2],"z94.com":[2],"za.gl":[2],"za.uy":[2],"zawszepomorze.pl":[2],"zdopravy.cz":[2],"zee5.com":[85,2],"zeriun.cc":[2],"zeroupload.com":[2],"zertalious.xyz":[36],"zeta-ai.io":[135],"zippyshare.day":[2],"zsexf.com":[2]},"where":[{"domain":"mmsbee\\d+\\.com","rules":[2]}],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["method:HEAD"],["/pagead2\\.googlesyndication\\.com|tag\\/js\\/gpt\\.js|securepubads\\.g\\.doubleclick\\.net\\/static|pubads\\.g\\.doubleclick\\.net\\/gampad\\/ads|prod\\/utag\\.js|tealiumiq\\.com|analytics\\.tiktok\\.com|\\/ads\\/banner/"],["pagead2.googlesyndication.com"],["www3.doubleclick.net"],["googleads.g.doubleclick.net"],["securepubads.g.doubleclick.net"],["https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"],["adsbygoogle.js"],["moonicorn.network"],["adsbygoogle"],["/pagead2\\.googlesyndication\\.com|doubleclick\\.net|adservice\\.google\\.com/"],["/tag.min.js"],["cookiebanner"],["cdn.bmcdn6.com"],["/adsbygoogle|doubleclick/"],["/pagead2\\.googlesyndication\\.com|realsrv\\.com|\\/async-ads\\.js/"],["/vast.js"],["/magsrv\\.com|\\/ad-provider\\.js/"],["/histats\\.com|pagead2\\.googlesyndication\\.com/"],["/audio-ads/manifest"],["/outbrain\\.com|adligature\\.com|quantserve\\.com|srvtrck\\.com/"],["mode:no-cors"],["widgets.outbrain.com"],["/pagead2\\.googlesyndication\\.com|cdn\\.cxense\\.com|securepubads\\.g\\.doubleclick\\.net/"],["securepubads.g.doubleclick.net/gampad/ads"],["gpt.js"],["/pagead2\\.googlesyndication\\.com|cdn\\.snigelweb\\.com/"],["imasdk.googleapis.com"],["covivado.club/vast3/"],["/doubleclick|ads-twitter.com|google-analytics.com|adsbygoogle/"],["adoto.net"],["doubleclick.net"],["/pagead|adserve|adsbygoogle|doubleclick/"],["/amazon-adsystem\\.com|pubmatic\\.com|ib\\.adnxs\\.com/"],[".js method:HEAD"],["/pagead2\\.googlesyndication\\.com|securepubads\\.g\\.doubleclick\\.net/","","opaque"],["/\\/(ad(ex|gpt)|weborama)\\.js/"],["/a-mo\\.net|adnxs\\.com|prebid|creativecdn\\.com|e-planning\\.net|quantumdex\\.io/"],["/ssp\\.rambler\\.ru\\/capirs_async\\.js|wi-fi\\.ru\\/mtt\\/configs\\/sites\\/dtf\\.js|yandex\\.ru\\/ads\\//"],["/pahtag\\.tech|adsbygoogle/"],["pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"],["v.fwmrm.net/ad/g/1"],["pubadx-ad.js"],["/(jubnaadserve|googlesyndication)\\.com/"],["ads-api.twitter.com"],["googleadservices.com"],["/pagead2\\.googlesyndication\\.com|secure\\.quantserve\\.com/"],["/scorecardresearch\\.com|outbrain\\.com|taboola\\.com|criteo\\.net|rubiconproject\\.com|adform\\.net|casalemedia\\.com|adservice\\.google\\.com/","","opaque"],["/pagead2\\.googlesyndication\\.com|www3\\.doubleclick\\.net/"],["/cdn\\.bmcdn3\\.com|appsha-pnd\\.ctengine\\.io/"],["adm.shinobi.jp"],["/pagead2\\.googlesyndication\\.com|amenrecorder\\.com|adpushup\\.com/"],["/pagead2\\.googlesyndication.com|static\\.doubleclick\\.net/"],["/partners/home"],["ads.cstalking.tv"],["/pagead2\\.googlesyndication\\.com|cloudfront\\.net\\/\\?.*=/"],["/adligature\\.com|widgets\\.outbrain\\.com\\/outbrain\\.js|srvtrck\\.com|quantserve\\.com/"],["ads-twitter.com"],["agead2.googlesyndication.com/pagead/js/adsbygoogle.js"],["/\\/www\\/delivery\\/.*vast/"],["havenclick.com"],["/ads-twitter\\.com|pagead|googleads|doubleclick/","","opaque"],["adsbygoogle","length:60000-60001"],["/adsboosters|pagead2\\.googlesyndication\\.com/"],["/invoke.js"],["/www3\\.doubleclick\\.net|pagead2\\.googlesyndication\\.com/"],["method:HEAD mode:no-cors"],["/tsyndicate.com|jads.co/"],["/pagead2\\.googlesyndication\\.com|doubleclick\\.net|yandex\\.ru\\/ads\\/|an\\.yandex\\.ru\\/system\\/context\\.js/","","opaque"],["/serve/ajs.php"],["thaudray.com"],["cloudfront.net"],["gloacmug.net"],["/cloudflareinsights\\.com\\/beacon\\.min\\.js|ccmiocw\\.com|doubleclick\\.net|tapioni\\.com|wpadmngr\\.com|wyhifdpatl\\.com|wbilvnmool\\.com|cloudfront\\.net\\/\\?|\\/scripts\\/popad\\.js/"],["chpadblock.com"],["ads.juicyads.com"],["/adsbygoogle|securepubads\\.g\\.doubleclick\\.net/"],["adskeeper.com"],["/pagead2\\.googlesyndication\\.com|adblockanalytics\\.com/"],["realsrv.com"],["_adcheck"],["/abscloud\\.org|llvpn\\.com/","emptyStr","opaque"],["/adoto\\.net|pagead2\\.googlesyndication\\.com/"],["wtg-ads.com"],["/www3\\.doubleclick\\.net|googlesyndication/"],["static.doubleclick.net/instream/ad_status.js"],["/doubleclick\\.net|adsbygoogle\\.js/"],["/google-analytics\\.com|adblockanalytics\\.com/"],["/ip-acl-all.php"],["services.vlitag.com/adv"],["/pagead2\\.googlesyndication\\.com|jubnaadserve\\.com/"],["imasdk.googleapis.com/js/sdkloader/ima3.js"],["adblockanalytics.com"],["/adsbygoogle|googima\\.js/"],["/ad\\.(xml|json)\\?|tvn\\.hit\\.gemius\\.pl/","emptyStr"],["plex.tv/api/v2/ads/vendors","emptyStr"],["wpadmngr.com"],["/pagead2\\.googlesyndication\\.com|\\/ad\\.js/"],["/poweredby\\.jads\\.co|cdn\\.tsyndicate\\.com/"],["cdn.fuseplatform.net","","opaque"],["adskeeper"],["doubleclick"],["/pagead2\\.googlesyndication\\.com|getRandomBanner/"],["doubleclick.net/gampad/ads"],[".io/ads/"],["ezojs.com"],["cdn.taboola.com"],["track.vcommission.com"],["googletagmanager.com"],["/sourceforge\\.net\\/about\\/(?:(?:top|floating)_sitewide|site(?:wide_?)?(?:top|float)|mobile_unit)/","emptyStr"],["/firebase-messaging.js"],["/pagead2\\.googlesyndication\\.com|adsafeprotected\\.com|adsense\\/search\\/ads\\.js|cdn\\.iubenda\\.com\\/cs\\/iubenda_cs\\.js/"],["tpc.googlesyndication.com"],["/adsbygoogle|divorceabetpiano\\.com/"],["googima.js"],["/\\.(ico|js)$/"],["googletagmanager.com/gtag/js","length:450-500"],["https://ads-api.twitter.com"],["/googlesyndication\\.com|doubleclick\\.net|adform\\.net/"],["cdn.snigelweb.com"],["prebid."],["adrise.tv/js/ads.js"],["/adocean\\.pl\\/.*ad\\.xml/"],["v.fwmrm.net"],["/\\/code\\.js|xadsmart\\.com/"],["/pagead2\\.googlesyndication\\.com|googletagservices\\.com|freelygreatestscammer\\.com/"],["imasdk.googleapis.com/js/core/dai_iframe"],["/pagead2\\.googlesyndication\\.com|doubleclick\\.net/"],["/(\\.com|\\.ru)$/ method:HEAD"],["magsrv.com"],["/adsbygoogle|highrevenueformat\\.com/"],["/doubleclick\\.com/ method:HEAD","","opaque"],["/quantserve\\.com|adligature\\.com|srvtrck\\.com|outbrain\\.com|primis\\.tech|hotjar\\.com|googlesyndication\\.com/"],["/pagead2\\.googlesyndication\\.com|in\\.getclicky\\.com/"],["/pagead2\\.googlesyndication\\.com/ method:HEAD mode:no-cors"],["tpc.googlesyndication.com/sodar/sodar2.js"]];
const run = function preventFetch(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function preventFetch(source, propsToMatch) {
    var responseBody = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "emptyObj";
    var responseConfig = arguments.length > 3 ? arguments[3] : undefined;
    if (typeof fetch === "undefined" || typeof Proxy === "undefined" || typeof Response === "undefined") {
      return;
    }
    var INVALID_RESPONSE_VALUE_MARKER = null;
    var getInvalidResponseConfigMessage = function getInvalidResponseConfigMessage(value) {
      return `Invalid responseConfig parameter: '${value}'`;
    };
    var nativeRequestClone = Request.prototype.clone;
    var strResponseBody;
    if (responseBody === "" || responseBody === "emptyObj") {
      strResponseBody = "{}";
    } else if (responseBody === "emptyArr") {
      strResponseBody = "[]";
    } else if (responseBody === "emptyStr") {
      strResponseBody = "";
    } else if (responseBody === "true" || responseBody.match(/^length:\d+(?:-\d+)?$/)) {
      strResponseBody = generateRandomResponse(responseBody);
    } else {
      logMessage(source, `Invalid responseBody parameter: '${responseBody}'`);
      return;
    }
    var parsedResponseConfig = parseResponseConfig(responseConfig, (function(invalidValue) {
      return logMessage(source, getInvalidResponseConfigMessage(invalidValue));
    }));
    if (parsedResponseConfig === INVALID_RESPONSE_VALUE_MARKER) {
      return;
    }
    var EXTENSION_SCHEMES = [ "chrome-extension:", "moz-extension:", "ms-browser-extension:", "safari-web-extension:" ];
    var isExtensionScheme = function isExtensionScheme(url) {
      return EXTENSION_SCHEMES.some((function(scheme) {
        return url.startsWith(scheme);
      }));
    };
    var getResponseType = function getResponseType(request) {
      try {
        var {mode: mode} = request;
        if (mode === undefined || mode === "cors" || mode === "no-cors") {
          var fetchURL = new URL(request.url);
          if (fetchURL.origin === document.location.origin) {
            return "basic";
          }
          return mode === "no-cors" ? "opaque" : "cors";
        }
      } catch (error) {
        logMessage(source, `Could not determine response type: ${error}`);
      }
      return undefined;
    };
    var handlerWrapper = async function handlerWrapper(target, thisArg, args) {
      var shouldPrevent = false;
      var fetchData = getFetchData(args, nativeRequestClone);
      if (typeof propsToMatch === "undefined") {
        logMessage(source, `fetch( ${objectToString(fetchData)} )`, true);
        hit(source);
        return Reflect.apply(target, thisArg, args);
      }
      shouldPrevent = matchRequestProps(source, propsToMatch, fetchData);
      if (shouldPrevent) {
        hit(source);
        var resolvedResponseConfig = {};
        try {
          resolvedResponseConfig = getResolvedResponseConfig(parsedResponseConfig, getResponseType(fetchData));
          var origResponse = await Reflect.apply(target, thisArg, args);
          if (!origResponse.ok || isExtensionScheme(origResponse.url)) {
            return createResponse({
              body: strResponseBody,
              ok: resolvedResponseConfig.ok,
              redirected: resolvedResponseConfig.redirected,
              requestUrl: fetchData.url,
              status: resolvedResponseConfig.status,
              statusText: resolvedResponseConfig.statusText,
              type: resolvedResponseConfig.type
            });
          }
          return modifyResponse(origResponse, {
            body: strResponseBody,
            ok: resolvedResponseConfig.ok,
            redirected: resolvedResponseConfig.redirected,
            status: resolvedResponseConfig.status,
            statusText: resolvedResponseConfig.statusText,
            type: resolvedResponseConfig.type
          });
        } catch (ex) {
          return createResponse({
            body: strResponseBody,
            ok: resolvedResponseConfig.ok,
            redirected: resolvedResponseConfig.redirected,
            requestUrl: fetchData.url,
            status: resolvedResponseConfig.status,
            statusText: resolvedResponseConfig.statusText,
            type: resolvedResponseConfig.type
          });
        }
      }
      return Reflect.apply(target, thisArg, args);
    };
    var fetchHandler = {
      apply: handlerWrapper
    };
    fetch = new Proxy(fetch, fetchHandler);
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
  function getFetchData(e, t) {
    var a, n, c = {}, f = e[0];
    if (f instanceof Request) {
      var r = t.call(f), s = getRequestData(r);
      a = s.url, n = s;
    } else a = f, n = e[1];
    (c.url = a instanceof URL ? a.href : a, n instanceof Object) && Object.keys(n).forEach((function(e) {
      c[e] = n[e];
    }));
    return c;
  }
  function objectToString(t) {
    return t && "object" == typeof t ? isEmptyObject(t) ? "{}" : Object.entries(t).map((function(t) {
      var n = t[0], e = t[1], o = e;
      return e instanceof Object && (o = `{ ${objectToString(e)} }`), `${n}:"${o}"`;
    })).join(" ") : String(t);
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
  function logMessage(e, o) {
    var r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2], a = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3], {name: n, verbose: g} = e;
    if (r || g) {
      var i = console.log;
      a ? i(`${n}: ${o}`) : Array.isArray(o) ? i(`${n}:`, ...o) : i(`${n}:`, o);
    }
  }
  function createResponse() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
      body: "{}"
    }, t = void 0 === e.body ? "{}" : e.body, s = getFilteredResponseDefaults(e.type), o = void 0 === s.body ? t : s.body, d = e.status;
    void 0 === d && (d = void 0 === s.status ? 200 : s.status);
    var r = e.statusText;
    void 0 === r && (r = void 0 === s.statusText ? "OK" : s.statusText);
    var a = e.ok;
    void 0 === a && (a = void 0 === e.status && void 0 === s.ok || isSuccessResponseStatus(d));
    var i = void 0 !== e.redirected && e.redirected, n = void 0 === e.type ? "basic" : e.type, u = s.url;
    void 0 === u && (u = void 0 === e.requestUrl ? "" : e.requestUrl);
    var v = void 0 !== s.body, y = e.headers;
    v ? y = {} : void 0 === y && (y = {
      "Content-Length": null === t ? "0" : String((new TextEncoder).encode(t).length)
    });
    var l = getSafeResponseStatus(d), p = new Response(o, {
      headers: y,
      status: l < 200 ? 200 : l,
      statusText: r
    });
    return defineReadonlyResponseProps(p, {
      body: o,
      ok: a,
      redirected: i,
      status: d,
      statusText: r,
      type: n,
      url: u
    }), p;
  }
  function copyResponseHeaders(n) {
    var e = {};
    return null == n || n.forEach((function(n, o) {
      e[o] = n;
    })), e;
  }
  function defineReadonlyResponseProps(e, t) {
    var u = {};
    void 0 !== t.body && null === t.body && null !== e.body && (u.body = {
      value: null
    }), void 0 !== t.status && e.status !== t.status && (u.status = {
      value: t.status
    }), void 0 !== t.statusText && e.statusText !== t.statusText && (u.statusText = {
      value: t.statusText
    }), void 0 !== t.url && e.url !== t.url && (u.url = {
      value: t.url
    }), void 0 !== t.type && e.type !== t.type && (u.type = {
      value: t.type
    }), void 0 !== t.ok && e.ok !== t.ok && (u.ok = {
      value: t.ok
    }), void 0 !== t.redirected && e.redirected !== t.redirected && (u.redirected = {
      value: t.redirected
    }), Object.keys(u).length > 0 && Object.defineProperties(e, u);
  }
  function getFilteredResponseDefaults(e) {
    return "opaque" !== e && "error" !== e && "opaqueredirect" !== e ? {} : {
      body: null,
      ok: false,
      status: 0,
      statusText: "",
      url: ""
    };
  }
  function getResolvedResponseConfig(e, n) {
    var o = {};
    return void 0 !== n && (o.type = n), null == e ? o : Object.assign(o, e);
  }
  function getSafeResponseStatus(e) {
    return "number" == typeof e && e >= 0 && e <= 599 ? e : 200;
  }
  function isSuccessResponseStatus(s) {
    return s >= 200 && s <= 299;
  }
  function isValidResponseStatus(e) {
    return "number" == typeof e && Number.isFinite(e) && Math.floor(e) === e && e >= 0 && e <= 599;
  }
  function modifyResponse(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
      body: "{}"
    }, s = void 0 === t.body ? "{}" : t.body, o = void 0 === t.type ? e.type : t.type, d = getFilteredResponseDefaults(o), a = void 0 === d.body ? s : d.body, i = t.status;
    void 0 === i && (i = void 0 === d.status ? e.status : d.status);
    var r = t.statusText;
    void 0 === r && (r = void 0 === d.statusText ? e.statusText : d.statusText);
    var u = t.ok;
    void 0 === u && (u = void 0 === t.status && void 0 === d.ok ? e.ok : isSuccessResponseStatus(i));
    var v = void 0 === t.redirected ? e.redirected : t.redirected, n = d.url;
    void 0 === n && (n = e.url);
    var y = void 0 !== d.body ? {} : copyResponseHeaders(null == e ? void 0 : e.headers), p = getSafeResponseStatus(i), l = new Response(a, {
      status: p < 200 ? 200 : p,
      statusText: r,
      headers: y
    });
    return defineReadonlyResponseProps(l, {
      body: a,
      ok: u,
      redirected: v,
      status: i,
      statusText: r,
      type: o,
      url: n
    }), l;
  }
  function parseResponseConfig(e, t) {
    var reportInvalid = function reportInvalid() {
      return "function" == typeof t && t(e), null;
    }, r = new Set([ "basic", "cors", "error", "opaque", "opaqueredirect" ]), n = new Set([ "", "OK", "Continue", "Not Found" ]);
    if (void 0 !== e) {
      if (r.has(e)) return {
        type: e
      };
      var s, i = e.trim();
      if (!i.startsWith("{") || !i.endsWith("}")) return reportInvalid();
      try {
        s = JSON.parse(i);
      } catch (e) {
        return reportInvalid();
      }
      if (!s || Array.isArray(s) || "object" != typeof s) return reportInvalid();
      for (var o = {}, a = Object.keys(s), f = 0; f < a.length; f += 1) {
        var u = a[f], p = s[u];
        if ("ok" !== u && "redirected" !== u || "boolean" != typeof p) {
          if ("status" === u && isValidResponseStatus(p)) o[u] = p; else if ("statusText" === u && "string" == typeof p && n.has(p)) o[u] = p; else {
            if ("type" !== u || "string" != typeof p || !r.has(p)) return reportInvalid();
            o[u] = p;
          }
        } else o[u] = p;
      }
      return o;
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
  function getRequestData(t) {
    var e = getRequestProps().map((function(e) {
      return [ e, t[e] ];
    }));
    return Object.fromEntries(e);
  }
  function getRequestProps() {
    return [ "url", "method", "headers", "body", "credentials", "cache", "redirect", "referrer", "referrerPolicy", "integrity", "keepalive", "signal", "mode" ];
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
  function generateRandomResponse(e) {
    return generateResponseContent(e, false);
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
    return t ? r : "";
  }
  function nativeIsFinite(i) {
    return (Number.isFinite || window.isFinite)(i);
  }
  function nativeIsNaN(N) {
    return (Number.isNaN || window.isNaN)(N);
  }
  function getNumberFromString(n) {
    var r = parseInt(n, 10);
    return nativeIsNaN(r) ? null : r;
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
    preventFetch.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "prevent-fetch", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
