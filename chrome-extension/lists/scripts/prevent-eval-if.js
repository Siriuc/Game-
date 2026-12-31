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
const numbers = pickRules({"hosts":{"7xm.xyz":[0],"akirabox.to":[1],"alle-tests.nl":[2],"allotech-dz.com":[0],"alttyab.net":[0],"apkdelisi.net":[0],"arabseed.social":[3],"arigl.com":[4],"atikrost.com":[0],"audiobooks4soul.com":[0],"australianfrequentflyer.com.au":[0],"automobile-catalog.com":[2],"bcanotesnepal.com":[5],"beef1999.blogspot.com":[6],"bellezashot.com":[7],"bestreamsports.org":[8],"bithub.win":[0],"blackhatworld.com":[9],"blog.miuiflash.com":[0],"bloxd.io":[10],"brasilsimulatormods.com":[0],"cboard.net":[2],"certificateland.com":[5],"chpadblock.com":[11],"cloudfam.io":[4],"conoscereilrischioclinico.it":[5],"cronachesalerno.it":[0],"cyberfile.me":[12],"dadhero.pl":[13],"dcode.fr":[14],"designparty.sx":[15],"djxmaza.in":[16],"dl-protect.link":[4],"downloadcursos.top":[0],"downloadtanku.org":[5],"dragonball-zxk.com":[0],"dramafren.org":[17],"egao.in":[18],"f1ingenerale.com":[5],"fazy.online":[5],"file-upload.com":[19],"freemagazines.top":[11],"freepornsex.net":[0],"freeshib.biz":[0],"game-repack.site":[1],"gamezizo.com":[19],"gamingdeputy.com":[2],"gaymaletubes.*":[0],"gbfile.com":[0],"gigacourse.com":[0],"globfone.com":[0],"gm-db.com":[0],"gocmod.com":[0],"goflix.sbs":[20],"gorodrabot.ru":[21],"gplastra.com":[0],"gsmware.com":[22],"gtf.com.ng":[5],"h-game18.xyz":[5],"hentaianimezone.com":[4],"hentaipaw.com":[23],"hentaiseason.com":[0],"hentaivideos.net":[24],"im9.eu":[25],"infinityblogger.in":[0],"infofuge.com":[0],"innpoland.pl":[13],"itopmusic.com":[11],"jipinsoft.com":[0],"joongdo.co.kr":[2],"justpaste.top":[0],"jyqx.online":[0],"kopetnews.id":[0],"kurakura21.space":[26],"kursors.lv":[0],"latesthdmovies.*":[0],"livenewsnow.com":[0],"liveon.sx":[27],"m.inven.co.kr":[2],"maccanismi.it":[0],"maketecheasier.com":[2],"maketoss.com":[5],"mamadu.pl":[13],"mdhstream.cc":[0],"migdalor-news.co.il":[5],"movi.pk":[0],"natemat.pl":[13],"nullphpscript.com":[0],"nvimfreak.com":[5],"oii.io":[19],"openstartup.tm":[5],"paradoxscans.com":[5],"piratehaven.xyz":[28],"plc247.com":[0],"porhubvideo.com":[0],"pornktubes.net":[0],"rabaty-booking.pl":[0],"rucore.net":[0],"sachiepvien.net":[0],"sampledrive.org":[17],"serverbd247.com":[0],"shineads.in":[0],"simulatormods.com":[0],"sonixgvn.net":[29],"stablediffusionxl.com":[5],"stringreveals.com":[0],"superpsx.com":[30],"swiftuploads.com":[1],"techhelpbd.com":[0],"techsbucket.com":[5],"thecustomrom.com":[0],"thephoblographer.com":[2],"thesaurus.net":[2],"thestockmarketwatch.com":[22],"tmail.io":[19],"topnewsshow.com":[5],"tromcap.com":[0],"udemycoursesfree.me":[0],"uiiumovie.*":[0],"usersdrive.com":[1],"vfxdownload.net":[0],"viva100.com":[2],"whats-on-netflix.com":[0],"winaero.com":[31],"xiaomifirmware.net":[0],"xn--nbkw38mlu2a.com":[5],"yuki0918kw.com":[5],"zone-telechargement.*":[4],"zovo.to":[1],"zpaste.net":[1]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["adsBlocked"],["atob"],["/07c225f3\\.online|content-loader\\.com|css-load\\.com|html-load\\.com/"],["targetUrls"],["l.parentNode.insertBefore(s"],["adbEnableForPage"],["/_statcounter|use_adebloker|my_ads_url/"],["pub_300x250 pub_300x250m text-ad textAd text_ad adBanner ad-banner ad_box adbox"],["reduce"],["decodeURIComponent(atob"],["page-kit.io"],["chp_adblock"],["/globalThis[\\s\\S]*?break;case/"],["isAdblockActive"],["google_ad_client"],["popunder"],["/Proxy=new Proxy\\(Proxy|window\\[_0x/"],["pagead2.googlesyndication.com"],["checker"],["ppuQnty"],["charCodeAt"],["yaContextCb"],["adblock"],["_0x"],["popUnderStage"],["adpreserve"],["UserCustomPop"],["popups"],["=__htas"],["-blackout"],["instanceof SyntaxError"],[".style.getPropertyValue(\"display\")"]];
const run = function preventEvalIf(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function preventEvalIf(source, search) {
    var searchRegexp = toRegExp(search);
    var nativeEval = window.eval;
    window.eval = function(payload) {
      if (!searchRegexp.test(payload.toString())) {
        return nativeEval.call(window, payload);
      }
      hit(source);
      return undefined;
    }.bind(window);
    window.eval.toString = nativeEval.toString.bind(nativeEval);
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
    preventEvalIf.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "prevent-eval-if", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
