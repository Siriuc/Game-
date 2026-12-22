// Общие настройки для всех скриптов расширения.
// Настройки: { ads, youtube, telegram, cookies } — true/false; paused — список сайтов-исключений.
var CB = window.CB || (window.CB = (function () {
  const DEFAULTS = { ads: true, youtube: true, telegram: true, cookies: true, paused: [] };
  const host = location.hostname.replace(/^www\./, '');
  let cache = null;
  const ready = new Promise((resolve) => {
    try {
      chrome.storage.sync.get(DEFAULTS, (s) => { cache = s || DEFAULTS; resolve(cache); });
    } catch (e) { cache = DEFAULTS; resolve(cache); }
  });
  function isPaused(s) {
    return (s.paused || []).some((p) => host === p || host.endsWith('.' + p));
  }
  // Запускает fn, только если модуль включён и сайт не на паузе.
  function whenOn(module, fn) {
    ready.then((s) => {
      if (!s[module] || isPaused(s)) {
        document.documentElement && document.documentElement.setAttribute('data-cb-off-' + module, '');
        return;
      }
      fn(s);
    });
  }
  // Сразу ставим атрибут, чтобы CSS-скрытие работало, пока модуль не выключен.
  function markOn(module) {
    const set = () => document.documentElement.setAttribute('data-cb-' + module, '');
    if (document.documentElement) set(); else document.addEventListener('readystatechange', set, { once: true });
    ready.then((s) => {
      if (!s[module] || isPaused(s)) document.documentElement.removeAttribute('data-cb-' + module);
    });
  }
  function count(kind, n) {
    try { chrome.runtime.sendMessage({ type: 'count', kind, n: n || 1 }); } catch (e) {}
  }
  return { whenOn, markOn, count, host };
})());
