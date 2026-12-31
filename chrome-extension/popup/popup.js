const DEFAULTS = { ads: true, youtube: true, twitch: true, twitchQuality: true, telegram: true, cookies: true, paused: [] };
const $ = (id) => document.getElementById(id);

async function init() {
  $('version').textContent = chrome.runtime.getManifest().version;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const isWeb = /^https?:/.test((tab && tab.url) || '');
  const host = isWeb ? new URL(tab.url).hostname.replace(/^www\./, '') : '';
  $('site').textContent = host || 'служебная страница';

  const showState = (text, needsReload) => {
    $('state').textContent = text;
    $('state').hidden = !text;
    $('reload').hidden = !needsReload;
  };
  $('reload').addEventListener('click', () => { chrome.tabs.reload(tab.id); window.close(); });

  const s = await chrome.storage.sync.get(DEFAULTS);
  document.querySelectorAll('input[data-key]').forEach((box) => {
    box.checked = !!s[box.dataset.key];
    box.addEventListener('change', async () => {
      await chrome.storage.sync.set({ [box.dataset.key]: box.checked });
      if (isWeb) showState('Чтобы изменение сработало, обновите страницу.', true);
    });
  });

  const { stats = {} } = await chrome.storage.local.get('stats');
  for (const kind of ['youtube', 'twitch', 'telegram', 'cookies']) $('n-' + kind).textContent = (stats[kind] || 0).toLocaleString('ru-RU');
  $('n-ads').textContent = (tab && /^\d+$/.test(await chrome.action.getBadgeText({ tabId: tab.id }))) ? await chrome.action.getBadgeText({ tabId: tab.id }) : '0';

  // Страницу, открытую до установки, расширение ещё не видит.
  const paused = s.paused.includes(host);
  if (isWeb && !paused) {
    const alive = await chrome.tabs.sendMessage(tab.id, { type: 'ping' }).catch(() => false);
    if (!alive) showState('Эта страница открыта до установки или обновления расширения. Обновите её, и оно заработает.', true);
  }

  $('pause').disabled = !host;
  $('pause').textContent = paused ? 'Включить снова на этом сайте' : 'Выключить на этом сайте';
  $('pause').addEventListener('click', async () => {
    await chrome.storage.sync.set({ paused: paused ? s.paused.filter((p) => p !== host) : [...s.paused, host] });
    // Даём фоновой части применить настройку, чтобы страница загрузилась уже по-новому.
    setTimeout(() => { chrome.tabs.reload(tab.id); window.close(); }, 300);
  });

  const open = (page) => () => chrome.tabs.create({ url: chrome.runtime.getURL(page) });
  $('check').addEventListener('click', open('status/status.html'));
  $('diag').addEventListener('click', open('diagnostics/diagnostics.html'));
}
init();
