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
const numbers = pickRules({"hosts":{"10.com.au":[0],"1001tracklists.com":[1],"10play.com.au":[0],"eshentai.tv":[2],"startpage.com":[3]},"where":[{"domain":"^4pda\\.to$","rules":[4,5,6,7,8,9]}],"except":{}}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = [[".ad-test-element","display","block"],["a[href]","display","block"],[".h-block-250","display","block"],[".ad.a-bg","display","block"],["article[itemid] ~ article:not([itemid])","display","block"],["body > * > * > * > div[id][class]","display","block"],["body > * > * > * > *:not(div)[id][class] ~ *:not(div)[id][class] > *:not(div)[class] article","height","149px"],["body > * > * > * > *:not(div)[id][class] ~ *:not(div)[id][class] > *:not(div)[class] article > article","display","block"],["body > * > * > * > *:not(div)[id][class] ~ *:not(div)[id][class] > *:not(div)[class] article","display","block"],["body > * > * > * > *:not(div)[id][class] ~ *:not(div)[id][class] [style^=\"overflow: hidden; height:\"] > *","display","block"]];
const run = function spoofCSS(source, args) {
  var flag = "done";
  var uniqueIdentifier = source.uniqueId + source.name + "_" + (Array.isArray(args) ? args.join("_") : "");
  if (source.uniqueId) {
    if (Window.prototype.toString[uniqueIdentifier] === flag) {
      return;
    }
  }
  function spoofCSS(source, selectors, cssPropertyName, cssPropertyValue) {
    if (!selectors) {
      return;
    }
    var uboAliases = [ "spoof-css.js", "ubo-spoof-css.js", "ubo-spoof-css" ];
    function convertToCamelCase(cssProperty) {
      if (!cssProperty.includes("-")) {
        return cssProperty;
      }
      var splittedProperty = cssProperty.split("-");
      var firstPart = splittedProperty[0];
      var secondPart = splittedProperty[1];
      return `${firstPart}${secondPart[0].toUpperCase()}${secondPart.slice(1)}`;
    }
    var shouldDebug = !!(cssPropertyName === "debug" && cssPropertyValue);
    var propToValueMap = new Map;
    if (uboAliases.includes(source.name)) {
      var {args: args} = source;
      var arrayOfProperties = [];
      var isDebug = args.at(-2);
      if (isDebug === "debug") {
        arrayOfProperties = args.slice(1, -2);
      } else {
        arrayOfProperties = args.slice(1);
      }
      for (var i = 0; i < arrayOfProperties.length; i += 2) {
        if (arrayOfProperties[i] === "") {
          break;
        }
        propToValueMap.set(convertToCamelCase(arrayOfProperties[i]), arrayOfProperties[i + 1]);
      }
    } else if (cssPropertyName && cssPropertyValue && !shouldDebug) {
      propToValueMap.set(convertToCamelCase(cssPropertyName), cssPropertyValue);
    }
    var spoofStyle = function spoofStyle(cssProperty, realCssValue) {
      return propToValueMap.has(cssProperty) ? propToValueMap.get(cssProperty) : realCssValue;
    };
    var cloakFunc = function cloakFunc(fn, thisArg, fnName) {
      var cloakedToString = function cloakedToString() {
        return `function ${fnName}() { [native code] }`;
      };
      var toStringOfToString = function toStringOfToString() {
        return "function toString() { [native code] }";
      };
      toStringOfToString.toString = toStringOfToString;
      cloakedToString.toString = toStringOfToString;
      var bound = fn.bind(thisArg);
      Object.defineProperty(bound, "name", {
        value: fnName
      });
      Object.defineProperty(bound, "toString", {
        value: cloakedToString
      });
      return bound;
    };
    var setRectValue = function setRectValue(rect, prop, value) {
      Object.defineProperty(rect, prop, {
        value: parseFloat(value)
      });
    };
    var cloakedToStringFactory = function cloakedToStringFactory(fnName) {
      var toString = function toString() {
        return `function ${fnName}() { [native code] }`;
      };
      var toStringOfToString = function toString() {
        return "function toString() { [native code] }";
      };
      toStringOfToString.toString = toStringOfToString;
      toString.toString = toStringOfToString;
      return toString;
    };
    var propsToBindSet = new Set([ "__defineGetter__", "__defineSetter__", "__lookupGetter__", "__lookupSetter__" ]);
    var getter = function getter(target, prop, receiver) {
      hit(source);
      if (prop === "toString") {
        return cloakedToStringFactory(target.name || "getComputedStyle");
      }
      if (propsToBindSet.has(prop)) {
        var nativeFn = target[prop];
        if (typeof nativeFn === "function") {
          return nativeFn.bind(target);
        }
      }
      return Reflect.get(target, prop, receiver);
    };
    var getComputedStyleWrapper = function getComputedStyleWrapper(target, thisArg, args) {
      if (shouldDebug) {
        debugger;
      }
      var style = Reflect.apply(target, thisArg, args);
      if (!args[0].matches(selectors)) {
        return style;
      }
      var proxiedStyle = new Proxy(style, {
        get(target, prop) {
          var CSSStyleProp = target[prop];
          if (typeof CSSStyleProp !== "function") {
            return spoofStyle(prop, CSSStyleProp || "");
          }
          if (prop !== "getPropertyValue") {
            return cloakFunc(CSSStyleProp, target, prop);
          }
          var getPropertyValueWrapper = function getPropertyValue(cssPropName) {
            var cssValue = target[cssPropName] || "";
            return spoofStyle(cssPropName, cssValue);
          };
          return cloakFunc(getPropertyValueWrapper, target, "getPropertyValue");
        },
        getOwnPropertyDescriptor(target, prop) {
          if (propToValueMap.has(prop)) {
            return {
              configurable: true,
              enumerable: true,
              value: propToValueMap.get(prop),
              writable: true
            };
          }
          return Reflect.getOwnPropertyDescriptor(target, prop);
        }
      });
      hit(source);
      return proxiedStyle;
    };
    var getComputedStyleHandler = {
      apply: getComputedStyleWrapper,
      get: getter
    };
    window.getComputedStyle = new Proxy(window.getComputedStyle, getComputedStyleHandler);
    var getBoundingClientRectWrapper = function getBoundingClientRectWrapper(target, thisArg, args) {
      if (shouldDebug) {
        debugger;
      }
      var rect = Reflect.apply(target, thisArg, args);
      if (!thisArg.matches(selectors)) {
        return rect;
      }
      var {x: x, y: y, height: height, width: width} = rect;
      var newDOMRect = new window.DOMRect(x, y, width, height);
      if (propToValueMap.has("top")) {
        setRectValue(newDOMRect, "top", propToValueMap.get("top"));
      }
      if (propToValueMap.has("bottom")) {
        setRectValue(newDOMRect, "bottom", propToValueMap.get("bottom"));
      }
      if (propToValueMap.has("left")) {
        setRectValue(newDOMRect, "left", propToValueMap.get("left"));
      }
      if (propToValueMap.has("right")) {
        setRectValue(newDOMRect, "right", propToValueMap.get("right"));
      }
      if (propToValueMap.has("height")) {
        setRectValue(newDOMRect, "height", propToValueMap.get("height"));
      }
      if (propToValueMap.has("width")) {
        setRectValue(newDOMRect, "width", propToValueMap.get("width"));
      }
      hit(source);
      return newDOMRect;
    };
    var getBoundingClientRectHandler = {
      apply: getBoundingClientRectWrapper,
      get: getter
    };
    window.Element.prototype.getBoundingClientRect = new Proxy(window.Element.prototype.getBoundingClientRect, getBoundingClientRectHandler);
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
    spoofCSS.apply(this, updatedArgs);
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
const apply = (args) => run({ name: "spoof-css", args, engine: '', version: '', verbose: false, domainName: url.hostname }, args);
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
