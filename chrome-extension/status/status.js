// Страница «Всё ли работает»: открывается после установки и обновления, а также из окошка расширения.
const DEFAULTS = { ads: true, youtube: true, twitch: true, twitchQuality: true, telegram: true, cookies: true, paused: [] };
const BLOCKERS = /adblock|ad block|ublock|adguard|ghostery|блокиров|\bttv\b/i;
const $ = (id) => document.getElementById(id);

function show(level, title, note) {
  const li = document.createElement('li');
  li.className = level;
  const text = document.createElement('div');
  text.textContent = title;
  if (note) text.append(Object.assign(document.createElement('small'), { textContent: note }));
  li.append(text);
  $('checks').append(li);
  return level !== 'bad';
}

async function check() {
  const s = await chrome.storage.sync.get(DEFAULTS);
  const [rulesets, scripts, extensions, tabs] = await Promise.all([
    chrome.declarativeNetRequest.getEnabledRulesets(),
    chrome.scripting.getRegisteredContentScripts(),
    chrome.management.getAll(),
    chrome.tabs.query({ url: ['http://*/*', 'https://*/*'] })
  ]);
  const has = (...ids) => ids.every((id) => rulesets.includes(id));
  const results = [];

  results.push(!s.ads ? show('off', 'Реклама на сайтах: выключено вами')
    : has('ads', 'ads-ru') ? show('ok', 'Реклама на сайтах блокируется', 'Списки AdGuard: общий и русский')
      : show('bad', 'Списки рекламы не загрузились', 'Нажмите круглую стрелку на карточке расширения на странице chrome://extensions.'));
  results.push(!s.youtube ? show('off', 'Реклама на YouTube: выключено вами')
    : has('youtube') && scripts.some(({ id }) => id === 'youtube') ? show('ok', 'Реклама на YouTube вырезается')
      : show('bad', 'Модуль YouTube не подключился', 'Нажмите круглую стрелку на карточке расширения на странице chrome://extensions.'));
  results.push(!s.twitch ? show('off', 'Реклама на Twitch: выключено вами')
    : scripts.some(({ id }) => id === 'twitch') ? show('ok', 'Реклама на Twitch вырезается', s.twitchQuality ? 'Качество при этом обычно не падает, особенно если вы вошли в аккаунт Twitch' : 'Пока идёт рекламная пауза, качество видео может быть ниже')
      : show('bad', 'Модуль Twitch не подключился', 'Нажмите круглую стрелку на карточке расширения на странице chrome://extensions.'));
  results.push(s.telegram ? show('ok', 'Реклама в Telegram Web прячется') : show('off', 'Реклама в Telegram Web: выключено вами'));
  results.push(!s.cookies ? show('off', 'Отказ от cookie: выключено вами')
    : has('cookies') ? show('ok', 'От cookie расширение отказывается само') : show('bad', 'Список окон про cookie не загрузился'));

  const others = extensions.filter((e) => e.enabled && e.id !== chrome.runtime.id && BLOCKERS.test(e.name));
  if (others.length) {
    show('warn', `Включён ещё один блокировщик: ${others.map((e) => e.name).join(', ')}`,
      'Два блокировщика мешают друг другу, особенно на YouTube и Twitch. Оставьте один, любой.');
  }
  if (s.paused.length) show('off', `Выключено на сайтах: ${s.paused.join(', ')}`);

  $('title').textContent = results.every(Boolean) ? 'Чистый браузер работает' : 'Чистый браузер работает не полностью';
  $('version').textContent = 'Версия ' + chrome.runtime.getManifest().version;

  // Страницы, открытые до установки, на вопрос расширения не отвечают.
  const silent = [];
  await Promise.all(tabs.filter((t) => !t.discarded).map((t) => chrome.tabs.sendMessage(t.id, { type: 'ping' }).catch(() => silent.push(t.id))));
  if (!silent.length) return;
  $('tabs').hidden = false;
  $('reload').textContent = `Обновить открытые страницы (${silent.length})`;
  $('reload').addEventListener('click', () => {
    silent.forEach((id) => chrome.tabs.reload(id));
    $('reload').disabled = true;
    $('reload').textContent = 'Готово';
  });
}
check();
