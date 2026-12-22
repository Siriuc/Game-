const DEFAULTS = { ads: true, youtube: true, telegram: true, cookies: true, paused: [] };
let host = '';

async function init() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  try { host = new URL(tab.url).hostname.replace(/^www\./, ''); } catch (e) {}
  if (!/^https?:/.test(tab && tab.url || '')) host = '';
  document.getElementById('site').textContent = host || 'служебная страница';

  const s = await chrome.storage.sync.get(DEFAULTS);
  document.querySelectorAll('input[data-key]').forEach((cb) => {
    cb.checked = !!s[cb.dataset.key];
    cb.addEventListener('change', () => chrome.storage.sync.set({ [cb.dataset.key]: cb.checked }));
  });

  const { stats = {} } = await chrome.storage.local.get('stats');
  for (const k of ['ads', 'youtube', 'telegram', 'cookies']) {
    document.getElementById('n-' + k).textContent = (stats[k] || 0).toLocaleString('ru-RU');
  }

  const pause = document.getElementById('pause');
  const paint = (list) => {
    const on = list.includes(host);
    pause.textContent = on ? 'Включить снова на этом сайте' : 'Выключить на этом сайте';
  };
  if (!host) pause.disabled = true, pause.style.opacity = .4;
  paint(s.paused);
  pause.addEventListener('click', async () => {
    const { paused } = await chrome.storage.sync.get(DEFAULTS);
    const list = paused.includes(host) ? paused.filter((p) => p !== host) : [...paused, host];
    await chrome.storage.sync.set({ paused: list });
    paint(list);
    chrome.tabs.reload(tab.id);
  });

  document.getElementById('diag').addEventListener('click', () => {
    chrome.tabs.create({ url: chrome.runtime.getURL('diagnostics/diagnostics.html') });
  });
}
init();
