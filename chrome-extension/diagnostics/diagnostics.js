// Проверка, почему тормозит Chrome. Сначала только смотрим, исправляем — по нажатию кнопки.
const $ = (s) => document.querySelector(s);
const GB = 1024 ** 3;
let fixes = [];

// Расширения, которые часто конфликтуют с блокировщиком или сильно грузят браузер.
const AD_BLOCKERS = /adblock|ublock|adguard|ghostery|privacy badger|ad block|блокиров/i;
const RISKY_PERMS = ['<all_urls>', '*://*/*', 'http://*/*', 'https://*/*', 'webRequest', 'webRequestBlocking', 'debugger', 'proxy', 'nativeMessaging'];

function card(title, value, level, note) {
  return `<div class="card ${level}"><small>${title}</small><b>${value}</b>${note ? `<small>${note}</small>` : ''}</div>`;
}
function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

async function cpuLoad() {
  const a = await chrome.system.cpu.getInfo();
  await new Promise((r) => setTimeout(r, 1000));
  const b = await chrome.system.cpu.getInfo();
  let busy = 0, total = 0;
  b.processors.forEach((p, i) => {
    const u = p.usage, o = a.processors[i].usage;
    total += u.total - o.total;
    busy += (u.total - o.total) - (u.idle - o.idle);
  });
  return { load: total ? Math.round((busy / total) * 100) : 0, cores: b.numOfProcessors, model: b.modelName };
}

async function scan() {
  $('#fixes').innerHTML = '<div class="empty">Проверяю…</div>';
  $('#log').innerHTML = '';
  fixes = [];

  const [mem, cpu, tabs, windows, exts] = await Promise.all([
    chrome.system.memory.getInfo(),
    cpuLoad(),
    chrome.tabs.query({}),
    chrome.windows.getAll(),
    chrome.management.getAll()
  ]);

  // ---- Сводка ----
  const usedPct = Math.round((1 - mem.availableCapacity / mem.capacity) * 100);
  const totalGb = (mem.capacity / GB).toFixed(1);
  const liveTabs = tabs.filter((t) => !t.discarded);
  const others = exts.filter((e) => e.id !== chrome.runtime.id && e.type === 'extension');
  const enabled = others.filter((e) => e.enabled);
  $('#summary').innerHTML = [
    card('Память занята', usedPct + '%', usedPct > 85 ? 'bad' : usedPct > 70 ? 'warn' : 'ok', `всего ${totalGb} ГБ`),
    card('Процессор сейчас', cpu.load + '%', cpu.load > 80 ? 'bad' : cpu.load > 50 ? 'warn' : 'ok', `${cpu.cores} ядер`),
    card('Открыто вкладок', tabs.length, liveTabs.length > 40 ? 'bad' : liveTabs.length > 20 ? 'warn' : 'ok', `в ${windows.length} окн.; активных ${liveTabs.length}`),
    card('Расширений включено', enabled.length, enabled.length > 15 ? 'bad' : enabled.length > 8 ? 'warn' : 'ok', `всего установлено ${others.length}`)
  ].join('');

  // ---- Вкладки ----
  const sleepable = tabs.filter((t) => !t.active && !t.discarded && !t.audible && !t.pinned && /^https?:/.test(t.url || ''));
  if (sleepable.length >= 5) {
    fixes.push({
      id: 'discard', checked: true, level: liveTabs.length > 20 ? 'bad' : 'warn',
      title: `Усыпить ${sleepable.length} фоновых вкладок`,
      text: 'Каждая открытая вкладка держит память и процессор. Усыплённая вкладка остаётся на месте и загрузится заново, когда вы на неё нажмёте. Вкладки с музыкой и закреплённые не трогаются.',
      run: async () => { let n = 0; for (const t of sleepable) { try { await chrome.tabs.discard(t.id); n++; } catch (e) {} } return `Усыплено вкладок: ${n}`; }
    });
  }

  // Повторяющиеся вкладки
  const byUrl = new Map();
  tabs.forEach((t) => { if (/^https?:/.test(t.url || '')) { const k = t.url.split('#')[0]; byUrl.set(k, [...(byUrl.get(k) || []), t]); } });
  const dups = [...byUrl.values()].filter((l) => l.length > 1).flatMap((l) => l.slice(1)).filter((t) => !t.active && !t.pinned && !t.audible);
  if (dups.length) {
    fixes.push({
      id: 'dups', checked: false, level: 'info',
      title: `Закрыть ${dups.length} повторяющихся вкладок`,
      text: 'Одна и та же страница открыта несколько раз. Останется по одной копии каждой.',
      run: async () => { await chrome.tabs.remove(dups.map((t) => t.id)); return `Закрыто дублей: ${dups.length}`; }
    });
  }

  // ---- Расширения ----
  const blockers = enabled.filter((e) => AD_BLOCKERS.test(e.name));
  blockers.forEach((e) => fixes.push({
    id: 'ext-' + e.id, checked: false, level: 'warn',
    title: `Выключить «${e.name}»`,
    text: 'Это тоже блокировщик рекламы. Два блокировщика сразу замедляют страницы и мешают друг другу, особенно на YouTube. Оставьте один: этот или «Чистый браузер».',
    run: async () => { await chrome.management.setEnabled(e.id, false); return `Выключено: ${e.name}`; }
  }));

  enabled.filter((e) => !blockers.includes(e)).forEach((e) => {
    const perms = [...(e.permissions || []), ...(e.hostPermissions || [])];
    const broad = perms.filter((p) => RISKY_PERMS.includes(p));
    const notStore = e.installType !== 'normal' && e.installType !== 'admin';
    if (!broad.length && !notStore) return;
    const reasons = [];
    if (broad.length) reasons.push('работает на каждом сайте, который вы открываете' + (broad.some((p) => /webRequest|debugger|proxy/.test(p)) ? ', перехватывает сетевые запросы' : ''));
    if (notStore) reasons.push('установлено не из Интернет-магазина Chrome' + (e.installType === 'sideload' ? ' (поставлено другой программой — проверьте, ставили ли вы его сами)' : ''));
    fixes.push({
      id: 'ext-' + e.id, checked: false, level: notStore ? 'bad' : 'info',
      title: `Выключить «${e.name}»`,
      text: `Расширение ${reasons.join('; ')}. Если вы им не пользуетесь — выключите: его потом можно включить обратно на странице chrome://extensions.`,
      run: async () => { await chrome.management.setEnabled(e.id, false); return `Выключено: ${e.name}`; }
    });
  });

  const disabled = others.filter((e) => !e.enabled && e.mayDisable);
  if (disabled.length) {
    fixes.push({
      id: 'uninstall-disabled', checked: false, level: 'info',
      title: `Удалить ${disabled.length} выключенных расширений`,
      text: 'Они не работают, но занимают место: ' + disabled.map((e) => '«' + e.name + '»').join(', ') + '. Chrome спросит подтверждение для каждого.',
      run: async () => { let n = 0; for (const e of disabled) { try { await chrome.management.uninstall(e.id, { showConfirmDialog: true }); n++; } catch (err) {} } return `Удалено расширений: ${n}`; }
    });
  }

  // ---- Кэш ----
  fixes.push({
    id: 'cache', checked: true, level: 'info',
    title: 'Очистить кэш (временные файлы сайтов)',
    text: 'Разросшийся кэш замедляет Chrome. Пароли, вход на сайты, закладки и история НЕ удаляются. Первые загрузки сайтов после очистки будут чуть дольше.',
    run: async () => { await chrome.browsingData.remove({ since: 0 }, { cache: true, cacheStorage: true }); return 'Кэш очищен'; }
  });
  fixes.push({
    id: 'history-old', checked: false, level: 'info',
    title: 'Удалить историю старше 3 месяцев',
    text: 'Большая история замедляет адресную строку и запуск. Последние 3 месяца остаются.',
    run: async () => {
      const until = Date.now() - 90 * 24 * 3600 * 1000;
      // browsingData удаляет «с даты по сейчас», поэтому старую историю удаляем через history API, если оно есть.
      if (chrome.history) { await chrome.history.deleteRange({ startTime: 0, endTime: until }); return 'Старая история удалена'; }
      return 'Пропущено: нет доступа к истории';
    }
  });

  if (usedPct > 85) {
    fixes.push({
      id: 'mem-note', checked: false, level: 'bad', info: true,
      title: 'Памяти почти не осталось',
      text: `Занято ${usedPct}% из ${totalGb} ГБ. Кроме Chrome память едят другие программы. Закройте ненужные программы или перезагрузите компьютер.`
    });
  }
  if (cpu.load > 80) {
    fixes.push({
      id: 'cpu-note', checked: false, level: 'bad', info: true,
      title: 'Процессор загружен почти полностью',
      text: 'Откройте диспетчер задач Chrome (Shift+Esc) и посмотрите, какая вкладка или расширение грузит процессор, — её стоит закрыть.'
    });
  }

  render();
}

function render() {
  const form = $('#fixes');
  if (!fixes.length) { form.innerHTML = '<div class="empty">Проблем не найдено.</div>'; return; }
  const tags = { bad: 'важно', warn: 'желательно', info: 'по желанию' };
  form.innerHTML = fixes.map((f) => `
    <label class="fix">
      ${f.info ? '<span style="width:18px;flex:none">⚠️</span>' : `<input type="checkbox" name="${esc(f.id)}" ${f.checked ? 'checked' : ''}>`}
      <div><b>${esc(f.title)}</b><span class="tag ${f.level}">${tags[f.level]}</span><p>${esc(f.text)}</p></div>
    </label>`).join('');
}

async function applyFixes() {
  const chosen = fixes.filter((f) => !f.info && document.querySelector(`input[name="${CSS.escape(f.id)}"]`)?.checked);
  const log = $('#log');
  log.innerHTML = '';
  if (!chosen.length) { log.innerHTML = '<li>Ничего не выбрано.</li>'; return; }
  $('#apply').disabled = true;
  for (const f of chosen) {
    const li = document.createElement('li');
    try { li.textContent = await f.run(); li.className = 'ok'; }
    catch (e) { li.textContent = `${f.title}: не получилось (${e.message})`; li.className = 'bad'; }
    log.appendChild(li);
  }
  $('#apply').disabled = false;
}

$('#apply').addEventListener('click', applyFixes);
$('#rescan').addEventListener('click', scan);
document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => chrome.tabs.create({ url: b.dataset.open })));
scan();
