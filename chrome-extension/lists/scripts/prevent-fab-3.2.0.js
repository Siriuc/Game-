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
const numbers = pickRules({"hosts":{"1000ps.at":[0],"109.163.231.44":[0],"123link.pro":[0],"123link.pw":[0],"123link.vip":[0],"5urokov.ru":[0],"7plus.com.au":[0],"99businessideas.com":[0],"ad-doge.com":[0],"adbeat.com":[0],"aeonsource.org":[0],"alsumaria.tv":[0],"andaluciainformacion.es":[0],"androidgreek.com":[0],"androidiani.com":[0],"androidmakale.com":[0],"anime-odcinki.pl":[0],"anime47.com":[0],"animeblkom.net":[0],"animextre.me":[0],"aphim.co":[0],"arabianbusiness.com":[0],"atresplayer.com":[0],"autocar.co.uk":[0],"autoroad.cz":[0],"azdictionary.com":[0],"batch.id":[0],"bdix.org":[0],"bebesymas.com":[0],"bemad.es":[0],"bg-gledai.tv":[0],"biters.io":[0],"blkom.com":[0],"bold.dk":[0],"bombuj.eu":[0],"bombuj.tv":[0],"broncos.com.au":[0],"bs.to":[0],"camiris.com":[0],"capage.in":[0],"cashrewards.com.au":[0],"cdnvideo.me":[0],"channel4.com":[0],"chd4.com":[0],"chelsea24news.pl":[0],"cinafoniaci.com":[0],"citytv.com":[0],"clk.ink":[0],"closeload.com":[0],"commentimemorabili.it":[0],"como5.com":[0],"compressnow.com":[0],"coolgames.com":[0],"cpmlink.net":[0],"cpopchanelofficial.com":[0],"crazyhd.com":[0],"cuatro.com":[0],"d-navi004.com":[0],"dalatmongm.site":[0],"dallasnews.com":[0],"damnripped.com":[0],"delivembed.cc":[0],"developerinsider.co":[0],"di.fm":[0],"diariodeleon.es":[0],"dingit.tv":[0],"ditchthecarbs.com":[0],"divinity.es":[0],"domowe-wypieki.pl":[0],"donnaglamour.it":[0],"dramaz.se":[0],"dvdgayonline.com":[0],"ebesucher.ru":[0],"eclypsia.com":[0],"ecuestre.es":[0],"egprices.com":[0],"egybest.site":[0],"elderland.de":[0],"elecgate.com":[0],"elektrobike-online.com":[0],"energytv.es":[0],"enterinit.com":[0],"eurosport.co.uk":[0],"eurosport.com":[0],"eurosport.de":[0],"eurosport.dk":[0],"eurosport.es":[0],"eurosport.fi":[0],"eurosport.fr":[0],"eurosport.nl":[0],"eurosport.no":[0],"eurosport.se":[0],"eurozpravy.cz":[0],"exxen.com":[0],"ez3c.tw":[0],"factoriadeficcion.com":[0],"fanseriesthaisub.com":[0],"farmeramania.de":[0],"fetishpapa.com":[0],"filesharing.io":[0],"filmozercy.com":[0],"firefile.cc":[0],"fisp.io":[0],"flooxer.com":[0],"fm.tuba.pl":[0],"freaktab.com":[0],"freepsdvn.com":[0],"freevpn.us":[0],"fshost.me":[0],"funimation.com":[0],"futbin.com":[0],"gagetmatome.com":[0],"gamefaucet.com":[0],"gamesource.it":[0],"gametop.com":[0],"gastroguide.de":[0],"gdforum.freeforums.net":[0],"geekrar.com":[0],"genbeta.com":[0],"getmega.net":[0],"gisher.org":[0],"globe24.cz":[0],"globo.com":[0],"gobits.io":[0],"gocolumbialions.com":[0],"grazia.fr":[0],"gs.by":[0],"gsmturkey.net":[0],"habblet.city":[0],"habboin.net":[0],"habbokritik.de":[0],"healbot.dpm15.net":[0],"heliohost.org":[0],"honeyhunterworld.com":[0],"hqq.tv":[0],"hukumonline.com":[0],"huynhhieu.com":[0],"hydrax.net":[0],"iade.com":[0],"idealsilhouette.com":[0],"imedikament.de":[0],"indianrailways.info":[0],"infotelematico.com":[0],"infoua.biz":[0],"innemedium.pl":[0],"inside-handy.de":[0],"iphonesoft.fr":[0],"iphonetweak.fr":[0],"ivg.it":[0],"j-talk.com":[0],"javhiv.com":[0],"jazzradio.com":[0],"jbzdy.pl":[0],"jntufastupdates.com":[0],"jovempan.uol.com.br":[0],"kangkimin.com":[0],"karanpc.com":[0],"karwan.tv":[0],"ketubanjiwa.com":[0],"kijk.nl":[0],"klyker.com":[0],"knowyourmeme.com":[0],"kochamjp.pl":[0],"konten.co.id":[0],"kphim.tv":[0],"kuchnia-domowa.pl":[0],"kwikmotion.com":[0],"ladige.it":[0],"lasvegassun.com":[0],"latinoweb-tv.com":[0],"laufpix.de":[0],"lavozdealmeria.es":[0],"league-funny.com":[0],"ledauphine.com":[0],"leechpremium.link":[0],"leitesculinaria.com":[0],"lifehacker.com":[0],"livesports.pw":[0],"logrosxbox.com":[0],"lols.gg":[0],"loveawake.com":[0],"mackie100projects.altervista.org":[0],"macx.cn":[0],"malzemebilimi.net":[0],"manyvids.com":[0],"marimo.me":[0],"matchat.online":[0],"mcrypto.club":[0],"medyaradar.com":[0],"meucdn.vip":[0],"meutimao.com.br":[0],"minecraftmin.net":[0],"miniroyale2.io":[0],"mirrorace.com":[0],"mitti.se":[0],"mmorpg.org.pl":[0],"mobilesringtones.com":[0],"mobinozer.com":[0],"moneyexcel.com":[0],"moneyhouse.ch":[0],"moneymag.cz":[0],"motorradonline.de":[0],"moviesunuss.net":[0],"mp4upload.com":[0],"mrwebmaster.it":[0],"mtled-novels.com":[0],"mtmad.es":[0],"muhendisimaaslari.com":[0],"musicradar.com":[0],"myanimelist.net":[0],"mylivesignature.com":[0],"mypussydischarge.com":[0],"myshorturls.blogspot.com":[0],"myvidster.com":[0],"nadaguides.com":[0],"ncaa.com":[0],"net4ts.com":[0],"newz.dk":[0],"nightpoint.io":[0],"novagente.pt":[0],"nrz.de":[0],"odkrywamyzakryte.com":[0],"oemdtc.com":[0],"okcaller.com":[0],"olympine.com":[0],"onlinetvrecorder.com":[0],"onvasortir.com":[0],"opensnow.com":[0],"orgasmnaut.com":[0],"ouo.io":[0],"outdoor-magazin.com":[0],"overwatch.pl":[0],"paladinsdecks.com":[0],"panjiachen.gitee.io":[0],"papalah.com":[0],"pdd.by":[0],"persianhive.com":[0],"pestleanalysis.com":[0],"pga.com":[0],"phys-kids.com":[0],"picmix.com":[0],"pikio.pl":[0],"play.anghami.com":[0],"playhydrax.com":[0],"playtube.ws":[0],"plugincim.com":[0],"pogo.com":[0],"polscygracze.pl":[0],"popcornflix.com":[0],"popcorntv.it":[0],"primochef.it":[0],"professionaltutorial.com":[0],"promobil.de":[0],"pspstation.org":[0],"publico.pt":[0],"purposegames.com":[0],"queenfaucet.website":[0],"quoka.de":[0],"racingsportscars.com":[0],"radiocut.fm":[0],"radiotunes.com":[0],"rapidrar.com":[0],"receivesms.co":[0],"replica-watch.info":[0],"reponsesphoto.fr":[0],"roadbike.de":[0],"robot-forum.com":[0],"ronron-blog.com":[0],"rte.ie":[0],"runnersworld.de":[0],"s-kip.eu":[0],"saglamindir.net":[0],"satoshihero.com":[0],"satoshimonster.com":[0],"seetv.tv":[0],"sentireascoltare.com":[0],"servedez.com":[0],"sh7.ch":[0],"shareinfo.pl":[0],"shencomics.com":[0],"shinden.pl":[0],"simple-devices.ru":[0],"sk-ip.ru":[0],"smszamok.ru":[0],"softonic.com":[0],"sol.dk":[0],"sorumatik.co":[0],"splinternews.com":[0],"stars24.cz":[0],"streamporn.pw":[0],"studyqueries.com":[0],"subtitletools.com":[0],"suj.nu":[0],"svapo.it":[0],"tagblatt.ch":[0],"teachios.com":[0],"techmody.io":[0],"technologywindow.com":[0],"techperiod.com":[0],"techspite.com":[0],"techsprobe.com":[0],"teepr.com":[0],"telecinco.es":[0],"telegraph.co.uk":[0],"thaiphysicsteacher.com":[0],"thaivisa.com":[0],"thechive.com":[0],"theonion.com":[0],"theroot.com":[0],"thesurfersview.com":[0],"thetakeout.com":[0],"tieusunguoinoitieng.com":[0],"today.it":[0],"trecetv.es":[0],"trendenciashombre.com":[0],"tribuntekno.com":[0],"tricksplit.io":[0],"truyenaudiocv.com":[0],"tsa-algerie.com":[0],"tubitv.com":[0],"turkcedersi.net":[0],"tutorialforlinux.com":[0],"tv8.com.tr":[0],"twi55.com":[0],"unityassetcollection.com":[0],"upstream.to":[0],"uvnc.com":[0],"veuclips.com":[0],"vidoza.net":[0],"vijesti.me":[0],"viuclips.net":[0],"vmf.edge-apps.net":[0],"vod-platform.net":[0],"vtvgiaitri.vn":[0],"waaw.to":[0],"waaw.tv":[0],"warda.at":[0],"watchseries1.cc":[0],"why-tech.it":[0],"win10.vn":[0],"windows7forum.pl":[0],"wordgames.com":[0],"worldfreeware.com":[0],"wpteq.org":[0],"xatakandroid.com":[0],"xnalgas.com":[0],"xpaja.net":[0],"yabiladi.com":[0],"yafud.pl":[0],"yamareco.com":[0],"yandexcdn.com":[0],"yannik.biz":[0],"yhocdata.com":[0]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [[]];
const run = function preventFab(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function preventFab(source) {
    hit(source);
    var Fab = function Fab() {};
    Fab.prototype.check = noopFunc;
    Fab.prototype.clearEvent = noopFunc;
    Fab.prototype.emitEvent = noopFunc;
    Fab.prototype.on = function(a, b) {
      if (!a) {
        b();
      }
      return this;
    };
    Fab.prototype.onDetected = noopThis;
    Fab.prototype.onNotDetected = function(a) {
      a();
      return this;
    };
    Fab.prototype.setOption = noopFunc;
    Fab.prototype.options = {
      set: noopFunc,
      get: noopFunc
    };
    var fab = new Fab;
    var getSetFab = {
      get() {
        return Fab;
      },
      set() {}
    };
    var getsetfab = {
      get() {
        return fab;
      },
      set() {}
    };
    if (Object.prototype.hasOwnProperty.call(window, "FuckAdBlock")) {
      window.FuckAdBlock = Fab;
    } else {
      Object.defineProperty(window, "FuckAdBlock", getSetFab);
    }
    if (Object.prototype.hasOwnProperty.call(window, "BlockAdBlock")) {
      window.BlockAdBlock = Fab;
    } else {
      Object.defineProperty(window, "BlockAdBlock", getSetFab);
    }
    if (Object.prototype.hasOwnProperty.call(window, "SniffAdBlock")) {
      window.SniffAdBlock = Fab;
    } else {
      Object.defineProperty(window, "SniffAdBlock", getSetFab);
    }
    if (Object.prototype.hasOwnProperty.call(window, "fuckAdBlock")) {
      window.fuckAdBlock = fab;
    } else {
      Object.defineProperty(window, "fuckAdBlock", getsetfab);
    }
    if (Object.prototype.hasOwnProperty.call(window, "blockAdBlock")) {
      window.blockAdBlock = fab;
    } else {
      Object.defineProperty(window, "blockAdBlock", getsetfab);
    }
    if (Object.prototype.hasOwnProperty.call(window, "sniffAdBlock")) {
      window.sniffAdBlock = fab;
    } else {
      Object.defineProperty(window, "sniffAdBlock", getsetfab);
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
  function noopFunc() {}
  function noopThis() {
    return this;
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    preventFab.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "prevent-fab-3.2.0", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
