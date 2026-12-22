// Фоновая часть: счётчики, включение/выключение блокировки и пауза на отдельных сайтах.
const DEFAULTS = { ads: true, youtube: true, telegram: true, cookies: true, paused: [] };

async function getSettings() { return chrome.storage.sync.get(DEFAULTS); }

// Применяет настройки к сетевой блокировке.
async function apply() {
  const s = await getSettings();
  await chrome.declarativeNetRequest.updateEnabledRulesets(
    s.ads ? { enableRulesetIds: ['ads'] } : { disableRulesetIds: ['ads'] }
  );
  // Сайты на паузе: для них пропускаем все запросы.
  const old = await chrome.declarativeNetRequest.getDynamicRules();
  const addRules = s.paused.length ? [{
    id: 1, priority: 100, action: { type: 'allowAllRequests' },
    condition: { requestDomains: s.paused, resourceTypes: ['main_frame', 'sub_frame'] }
  }] : [];
  await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: old.map((r) => r.id), addRules });
}

chrome.runtime.onInstalled.addListener(apply);
chrome.runtime.onStartup.addListener(apply);
chrome.storage.onChanged.addListener((c, area) => { if (area === 'sync') apply(); });

// Счётчики «сколько убрано».
chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg && msg.type === 'count') {
    chrome.storage.local.get({ stats: { ads: 0, youtube: 0, telegram: 0, cookies: 0 } }, ({ stats }) => {
      stats[msg.kind] = (stats[msg.kind] || 0) + (msg.n || 1);
      chrome.storage.local.set({ stats });
    });
  }
});
