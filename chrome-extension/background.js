// Фоновая часть: применяет настройки и подключает к каждой странице то, что ей нужно из списков.
import { hidingFor, hidingForNames, cookieNoticesFor, cookieNoticesForNames, isAdPopup, scriptsFor } from './background/lists.js';

const DEFAULTS = { ads: true, youtube: true, twitch: true, twitchQuality: true, telegram: true, cookies: true, paused: [] };
const RULESETS = { ads: ['ads', 'ads-ru', 'trackers'], youtube: ['youtube'], cookies: ['cookies'] };
// Сайты со своим выключателем и своими скриптами против видеорекламы.
const VIDEO = {
  youtube: {
    sites: ['youtube.com', 'youtube-nocookie.com', 'youtubekids.com'],
    js: ['lists/scripts/youtube.js', 'content/youtube-main.js'], matchOriginAsFallback: true
  },
  twitch: { sites: ['twitch.tv'], js: ['lists/scripts/twitch.js'] }
};
const TELEGRAM = 'web.telegram.org';
const ABOVE_ALL_LISTS = 9_000_000; // приоритет правил в самих списках доходит до 1 100 201

const within = (host, site) => host === site || host.endsWith('.' + site);
const isWeb = (address) => /^https?:/.test(address || '');
const hostOf = (address) => new URL(address).hostname;

let settings = null;
async function getSettings() {
  settings ??= await chrome.storage.sync.get(DEFAULTS);
  return settings;
}

// ───────────── Настройки ─────────────

async function applyNetwork(s) {
  const on = [], off = [];
  for (const [module, ids] of Object.entries(RULESETS)) (s[module] ? on : off).push(...ids);
  await chrome.declarativeNetRequest.updateEnabledRulesets({ enableRulesetIds: on, disableRulesetIds: off });

  // Сайты, на которых расширение выключено: пропускаем там все запросы.
  const skip = [...s.paused, ...Object.keys(VIDEO).flatMap((module) => (s[module] ? [] : VIDEO[module].sites))];
  const addRules = skip.length ? [{
    id: 1, priority: ABOVE_ALL_LISTS, action: { type: 'allowAllRequests' },
    condition: { requestDomains: skip, resourceTypes: ['main_frame', 'sub_frame'] }
  }] : [];
  await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: [1], addRules });
}

// Скрипты для YouTube и Twitch подключаем заранее: они должны сработать раньше кода самой страницы.
async function applyVideo(id, s) {
  const { sites, matchOriginAsFallback = false } = VIDEO[id];
  const js = id === 'twitch' && !s.twitchQuality ? ['content/twitch-live.js', ...VIDEO.twitch.js] : VIDEO[id].js;
  const [current] = await chrome.scripting.getRegisteredContentScripts({ ids: [id] });
  const matches = s[id] ? sites.filter((site) => !s.paused.includes(site)).map((site) => `*://*.${site}/*`) : [];
  if (!matches.length) {
    if (current) await chrome.scripting.unregisterContentScripts({ ids: [id] });
    return;
  }
  const script = {
    id, matches, js, matchOriginAsFallback, world: 'MAIN', runAt: 'document_start', allFrames: true,
    excludeMatches: s.paused.filter((p) => sites.some((site) => p !== site && within(p, site))).map((p) => `*://${p}/*`)
  };
  if (current) await chrome.scripting.updateContentScripts([script]);
  else await chrome.scripting.registerContentScripts([script]);
}

async function apply() {
  settings = null;
  const s = await getSettings();
  // Части независимы: сбой в одной не должен отключить остальные.
  const done = await Promise.allSettled([applyNetwork(s), ...Object.keys(VIDEO).map((id) => applyVideo(id, s)), s.ads ? null : forgetSiteScripts()]);
  for (const { reason } of done) if (reason) console.error('Чистый браузер: не удалось применить настройки', reason);
}

chrome.runtime.onInstalled.addListener(async ({ reason, previousVersion }) => {
  await apply();
  chrome.declarativeNetRequest.setExtensionActionOptions({ displayActionCountAsBadgeText: true });
  chrome.action.setBadgeBackgroundColor({ color: '#5f6368' });
  const version = chrome.runtime.getManifest().version;
  if (reason === 'install' || (reason === 'update' && previousVersion !== version)) {
    chrome.tabs.create({ url: 'status/status.html' });
  }
});
chrome.runtime.onStartup.addListener(apply);
chrome.storage.onChanged.addListener((changes, area) => { if (area === 'sync') apply(); });

// ───────────── Страницы ─────────────

// Что включено для этого адреса. Пауза действует на всю вкладку, вместе с вложенными фреймами.
async function modulesFor(address, tabId, isTopFrame) {
  const s = await getSettings();
  const top = isTopFrame ? address : (await chrome.tabs.get(tabId)).url;
  const paused = isWeb(top) && s.paused.some((p) => within(hostOf(top), p));
  // У YouTube, Twitch и Telegram свои выключатели, для остальных сайтов — «Реклама на сайтах».
  const host = hostOf(address);
  const video = Object.keys(VIDEO).find((id) => VIDEO[id].sites.some((site) => within(host, site)));
  const module = video || (host === TELEGRAM ? 'telegram' : 'ads');
  const ads = !paused && s[module];
  return { ads, telegram: ads && module === 'telegram', siteScripts: ads && ['ads', 'twitch'].includes(module), cookies: !paused && s.cookies };
}

// Скрипты против рекламы нужны не всем сайтам. Нужные подключаем, как только начался переход,
// и запоминаем: при следующем заходе Chrome вставит их сам.
const siteScripts = new Map(); // сайт → когда подключены
const loaded = chrome.scripting.getRegisteredContentScripts().then((list) => {
  for (const { id } of list) if (id.startsWith('site:')) siteScripts.set(id.slice(5), 0);
});

async function prepareScripts(address) {
  await loaded;
  const host = hostOf(address);
  if (siteScripts.has(host)) return;
  const js = await scriptsFor(address);
  if (!js.length || siteScripts.has(host)) return;
  siteScripts.set(host, Infinity);
  await chrome.scripting.registerContentScripts([{
    id: 'site:' + host, matches: [`*://${host}/*`], js,
    world: 'MAIN', runAt: 'document_start', allFrames: true, matchOriginAsFallback: true
  }]);
  siteScripts.set(host, Date.now());
}

async function forgetSiteScripts() {
  await loaded;
  const ids = [...siteScripts.keys()].map((host) => 'site:' + host);
  siteScripts.clear();
  if (ids.length) await chrome.scripting.unregisterContentScripts({ ids });
}

// Вкладки, которые открыл сайт, а не вы. Если такая сразу ведёт на рекламную сеть, закрываем её.
const openedBySites = new Map(); // вкладка → когда открыта
async function closeIfAd(tabId, address) {
  if (!isWeb(address) || !(Date.now() - openedBySites.get(tabId) < 10_000)) return;
  if ((await getSettings()).ads && await isAdPopup(address)) await chrome.tabs.remove(tabId);
}
chrome.webNavigation.onCreatedNavigationTarget.addListener(async ({ tabId, sourceTabId, url }) => {
  const source = await chrome.tabs.get(sourceTabId).catch(() => null);
  if (source && isWeb(source.url) && (await getSettings()).paused.some((p) => within(hostOf(source.url), p))) return;
  openedBySites.set(tabId, Date.now());
  closeIfAd(tabId, url).catch(() => {});
});
chrome.tabs.onRemoved.addListener((tabId) => openedBySites.delete(tabId));

chrome.webNavigation.onBeforeNavigate.addListener(async ({ url, tabId, frameId }) => {
  if (!isWeb(url)) return;
  try {
    if (frameId === 0) await closeIfAd(tabId, url);
    if ((await modulesFor(url, tabId, frameId === 0)).siteScripts) await prepareScripts(url);
  } catch (e) { /* вкладку уже закрыли */ }
});

chrome.webNavigation.onCommitted.addListener(async ({ url, tabId, frameId, documentId, timeStamp }) => {
  if (!isWeb(url)) return;
  const target = { tabId, documentIds: [documentId] };
  try {
    const on = await modulesFor(url, tabId, frameId === 0);
    if (on.telegram) await chrome.scripting.insertCSS({ target, files: ['content/telegram.css'], origin: 'USER' });
    if (on.ads) await hide(url, target, frameId === 0);
    if (on.siteScripts) {
      await prepareScripts(url);
      // Переход случился раньше, чем скрипты подключились, — запускаем их на этой странице сами.
      if (siteScripts.get(hostOf(url)) > timeStamp) {
        await chrome.scripting.executeScript({ target, files: await scriptsFor(url), world: 'MAIN', injectImmediately: true });
      }
    }
  } catch (e) { /* страница уже закрыта или сменилась */ }
});

async function hide(address, target, isTopFrame) {
  const { css, extended } = await hidingFor(address, isTopFrame);
  if (css) await chrome.scripting.insertCSS({ target, css, origin: 'USER' });
  if (!extended.length) return;
  await chrome.scripting.executeScript({ target, files: ['lists/extended-css.js'], injectImmediately: true });
  await chrome.scripting.executeScript({
    target, args: [extended], injectImmediately: true,
    func: (cssRules) => { const extended = new ExtendedCss({ cssRules }); extended.init(); extended.apply(); }
  });
}

// ───────────── Сообщения от страниц ─────────────

const answers = {
  // Новые классы и id на странице: рекламные прячем, а окна про cookie возвращаем скрипту cookies.js.
  async names({ names }, { tab, url, documentId }) {
    const on = await modulesFor(url, tab.id, true);
    const css = on.ads ? await hidingForNames(url, names) : null; // null — общие правила здесь не применяются
    const notices = on.cookies ? await cookieNoticesForNames(url, names) : [];
    if (css) await chrome.scripting.insertCSS({ target: { tabId: tab.id, documentIds: [documentId] }, css, origin: 'USER' });
    return { goOn: css !== null || on.cookies, notices };
  },
  cookieNotices: (_, { url }) => cookieNoticesFor(url),
  hideNotices: ({ css }, { tab, documentId }) => chrome.scripting.insertCSS({
    target: { tabId: tab.id, documentIds: [documentId] }, css, origin: 'USER'
  }),
  // Не больше четырёх отказов в минуту на сайт: иначе сайт, который после отказа перезагружается, зациклится.
  mayRefuse(_, { tab }) {
    const host = hostOf(tab.url);
    const recent = (refusals.get(host) || []).filter((time) => Date.now() - time < 60_000);
    refusals.set(host, [...recent, Date.now()]);
    return recent.length < 4;
  },
  count: ({ kind }) => count(kind)
};
const refusals = new Map();

chrome.runtime.onMessage.addListener((message, sender, reply) => {
  const answer = answers[message.type];
  if (!answer) return false;
  Promise.resolve(answer(message, sender)).then(reply, () => reply(null));
  return true; // ответим позже
});

// Счётчики для окошка расширения. Пишем по очереди, чтобы одновременные сообщения не затирали друг друга.
let counting = Promise.resolve();
function count(kind) {
  counting = counting.then(async () => {
    const { stats = {} } = await chrome.storage.local.get('stats');
    stats[kind] = (stats[kind] || 0) + 1;
    await chrome.storage.local.set({ stats });
  }).catch(() => {});
}
