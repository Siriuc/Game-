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
const numbers = pickRules({"hosts":{"adblock.turtlecute.org":[0],"kio.ac":[1],"msn.com":[2,3,4,5],"usatoday.com":[6]},"where":[],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [["button[aria-label^=\"Learn more about \"] { display: none !important; }",".notice_stack"],["style + [class][style=\"pointer-events: auto;\"] { display: none !important; }"],[".eocb-ads, .ad-container-skyscraper, .ad-container, .vd-ad, cs-native-ad-card-no-hover, display-ads, .display-ad-container, .display-ads-container, .views-right-rail-top-display, #entry-point-hp-wc-banner, .me-stripe-title-subtitle, #displayAdCard, a[href*=\".booking.com/\"], a[href^=\"https://amzn.to/\"], shopping-sd-card { display: none !important; }"],["cs-native-ad-card { visibility: hidden !important; }"],["#entry-point-hp-wc-header[style^=\"top:\"] { top: 0 !important; }"],["#entry-point-hp-wc-root-wrapper[style^=\"margin-top:\"] { margin-top: 0 !important; }"],[".ad-container { display: none !important; }"]];
const run = function injectCssInShadowDom(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function injectCssInShadowDom(source, cssRule) {
    var hostSelector = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "";
    var cssInjectionMethod = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "adoptedStyleSheets";
    if (!Element.prototype.attachShadow || typeof Proxy === "undefined" || typeof Reflect === "undefined") {
      return;
    }
    if (cssInjectionMethod !== "adoptedStyleSheets" && cssInjectionMethod !== "styleTag") {
      logMessage(source, `Unknown cssInjectionMethod: ${cssInjectionMethod}`);
      return;
    }
    if (cssRule.match(/(url|image-set)\(.*\)/i)) {
      logMessage(source, '"url()" function is not allowed for css rules');
      return;
    }
    var injectStyleTag = function injectStyleTag(shadowRoot) {
      try {
        var styleTag = document.createElement("style");
        styleTag.innerText = cssRule;
        shadowRoot.appendChild(styleTag);
        hit(source);
      } catch (error) {
        logMessage(source, `Unable to inject style tag due to: \n'${error.message}'`);
      }
    };
    var injectAdoptedStyleSheets = function injectAdoptedStyleSheets(shadowRoot) {
      try {
        var stylesheet = new CSSStyleSheet;
        try {
          stylesheet.insertRule(cssRule);
        } catch (e) {
          logMessage(source, `Unable to apply the rule '${cssRule}' due to: \n'${e.message}'`);
          return;
        }
        shadowRoot.adoptedStyleSheets = [ ...shadowRoot.adoptedStyleSheets, stylesheet ];
        hit(source);
      } catch (error) {
        logMessage(source, `Unable to inject adopted style sheet due to: \n'${error.message}'`);
        injectStyleTag(shadowRoot);
      }
    };
    var callback = function callback(shadowRoot) {
      if (cssInjectionMethod === "adoptedStyleSheets") {
        injectAdoptedStyleSheets(shadowRoot);
      } else if (cssInjectionMethod === "styleTag") {
        injectStyleTag(shadowRoot);
      }
    };
    hijackAttachShadow(window, hostSelector, callback);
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
  function hijackAttachShadow(t, a, e) {
    var o = {
      apply: function apply(t, o, c) {
        var h = Reflect.apply(t, o, c);
        return o && o.matches(a || "*") && e(h), h;
      }
    };
    t.Element.prototype.attachShadow = new Proxy(t.Element.prototype.attachShadow, o);
  }
  var updatedArgs = args ? [].concat(source).concat(args) : [ source ];
  try {
    injectCssInShadowDom.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "inject-css-in-shadow-dom", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
