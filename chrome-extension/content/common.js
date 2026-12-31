// Общее для всех скриптов расширения: настройки и связь с фоновой частью.
// Настройки: ads, youtube, twitch, telegram, cookies — включён ли модуль; paused — сайты, где расширение выключено.
var CB = window.CB && window.CB.whenOn ? window.CB : (window.CB = (() => {
  const DEFAULTS = { ads: true, youtube: true, twitch: true, telegram: true, cookies: true, paused: [] };

  // Выключают расширение для сайта целиком, поэтому во вложенном фрейме смотрим на адрес всей вкладки.
  const above = location.ancestorOrigins;
  let host = '';
  try { host = new URL(above && above.length ? above[above.length - 1] : location.href).hostname; } catch (e) { /* служебная страница */ }

  const settings = new Promise((resolve) => {
    try { chrome.storage.sync.get(DEFAULTS, (s) => resolve(s || DEFAULTS)); } catch (e) { resolve(DEFAULTS); }
  });
  const isOn = (module) => settings.then((s) => s[module] && !s.paused.some((p) => host === p || host.endsWith('.' + p)));

  // Запускает fn, только если модуль включён и сайт не на паузе.
  function whenOn(module, fn) { isOn(module).then((on) => { if (on) fn(); }); }

  // Вопрос фоновой части. Если расширение обновили, а страницу нет, связи уже нет — вернётся null.
  async function ask(type, data) {
    try { return await chrome.runtime.sendMessage({ type, ...data }); } catch (e) { return null; }
  }
  const count = (kind) => { ask('count', { kind }); };

  return { whenOn, ask, count, notices: new Set() };
})());
