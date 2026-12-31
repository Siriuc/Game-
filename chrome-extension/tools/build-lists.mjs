// Собирает папку lists/ из открытых списков AdGuard: базового (в него входит EasyList),
// русского и списка окон про cookie.
//
// Чтобы обновить списки:   node chrome-extension/tools/build-lists.mjs
// Нужны npm и Playwright с Chromium: в браузере проверяется, что Chrome понимает каждое правило.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, readFileSync, writeFileSync, copyFileSync, existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { hostNames, pickRules } from '../background/match.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'lists');
const ADS = [{ id: 2, file: 'network-base.json' }, { id: 1, file: 'network-ru.json' }];
const COOKIES = [{ id: 18, file: 'network-cookies.json' }];
const YOUTUBE = ['youtube.com', 'youtube-nocookie.com', 'youtubekids.com'];
const isYouTube = (host) => YOUTUBE.some((y) => host === y || host.endsWith('.' + y));

// ───────────── Пакеты со списками ─────────────
const tmp = mkdtempSync(path.join(tmpdir(), 'lists-'));
writeFileSync(path.join(tmp, 'package.json'), '{"private":true}');
execFileSync('npm', ['install', '--silent', '--no-audit', '--no-fund', '--ignore-scripts',
  '@adguard/dnr-rulesets', '@adguard/scriptlets', '@adguard/extended-css'], { cwd: tmp, stdio: 'inherit' });
const pkg = (name, ...rest) => path.join(tmp, 'node_modules/@adguard', name, ...rest);
const version = (name) => JSON.parse(readFileSync(pkg(name, 'package.json'), 'utf8')).version;
const { scriptlets } = await import(pathToFileURL(pkg('scriptlets', 'dist/index.js')));
const { RuleParser, QuoteUtils } = await import(pathToFileURL(pkg('agtree', 'dist/index.js')));

rmSync(OUT, { recursive: true, force: true });
mkdirSync(path.join(OUT, 'stubs'), { recursive: true });
mkdirSync(path.join(OUT, 'scripts'));
const save = (file, data) => writeFileSync(path.join(OUT, file), JSON.stringify(data) + '\n');

// ───────────── Сетевые правила ─────────────
// Десятки тысяч правил вида «заблокировать домен» складываем в одно с длинным списком доменов.
const usedStubs = new Set();
function buildNetwork(raw) {
  const groups = new Map();
  const rules = [];
  for (const { action, condition, priority = 1 } of raw) {
    if (condition.urlFilter === 'dummy.rule.adguard.com') continue;
    if (action.redirect?.extensionPath) {
      const file = path.basename(action.redirect.extensionPath);
      if (file === 'didomi-loader.js') continue; // эта заглушка отвечает сайту, что согласие на cookie дано
      if (!existsSync(pkg('scriptlets', 'dist/redirect-files', file))) continue;
      usedStubs.add(file);
      action.redirect.extensionPath = '/lists/stubs/' + file;
    }
    const domain = /^\|\|([a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z][a-z0-9-]*)\^$/.exec(condition.urlFilter || '');
    const { urlFilter, ...rest } = condition;
    if (action.type === 'block' && domain && !Object.keys(rest).some((k) => /requestDomains/i.test(k))) {
      const key = JSON.stringify([priority, rest]);
      if (!groups.has(key)) groups.set(key, { priority, action, condition: { ...rest, requestDomains: [] } });
      groups.get(key).condition.requestDomains.push(domain[1]);
    } else {
      rules.push({ priority, action, condition });
    }
  }
  for (const { condition } of groups.values()) {
    const all = new Set(condition.requestDomains);
    // Поддомен не нужен, если домен целиком уже в списке.
    condition.requestDomains = [...all].filter((d) => {
      for (let i = d.indexOf('.'); i > 0; i = d.indexOf('.', i + 1)) if (all.has(d.slice(i + 1))) return false;
      return true;
    }).sort();
  }
  return [...groups.values(), ...rules].map((r, i) => ({ id: i + 1, ...r }));
}

// ───────────── Разбор текста списка ─────────────
// Строка вида  [$условия]сайты#?#правило  →  { where, hosts, except, isException, kind, body }
const RULE = /^(?:\[\$(.*?)\])?([^#[\]{}()/\\$?|]*)#(@?)(%|\$\??|\?|)#(?![\^+])(.+)$/;

function toRegExp(pattern) { // «path=» пишут как обычное сетевое правило: * | ^ или целиком регулярное выражение
  if (!pattern) return '^/$'; // пустой path — только главная страница
  if (/^\/.+\/$/.test(pattern)) return pattern.slice(1, -1);
  return pattern.replace(/[.+?${}()[\]\\]/g, '\\$&').replace(/\^/g, '(?:[^\\w.%-]|$)').replace(/\*/g, '.*').replace(/^\|/, '^').replace(/\|$/, '$');
}

function parseRule(line) {
  const m = RULE.exec(line);
  if (!m) return null;
  const list = m[2].split(',').map((h) => h.trim().toLowerCase()).filter(Boolean);
  let hosts = list.filter((h) => h[0] !== '~');
  let where = null;
  if (m[1] !== undefined) {
    where = {};
    for (const part of m[1].split(/,(?=(?:path|domain|url)\b)/)) {
      const [, name, value = ''] = /^(\w+)(?:=(.*))?$/s.exec(part) || [];
      if (name === 'path') where.path = toRegExp(value);
      else if (name === 'url' && /^\/.+\/$/.test(value)) where.address = value.slice(1, -1);
      else if (name === 'domain' && /^\/.+\/$/.test(value)) where.domain = value.slice(1, -1);
      else if (name === 'domain') hosts = hosts.concat(value.split('|'));
      else return null;
    }
    if (hosts.length) where.hosts = hosts;
  }
  return { where, hosts, except: list.filter((h) => h[0] === '~').map((h) => h.slice(1)), isException: !!m[3], kind: m[4], body: m[5].trim() };
}

// Таблица «правило → номер» и к каким сайтам какие номера относятся.
class Table {
  items = []; numbers = new Map(); hosts = new Map(); except = new Map(); where = new Map();
  number(item, key = item) {
    if (!this.numbers.has(key)) { this.numbers.set(key, this.items.length); this.items.push(item); }
    return this.numbers.get(key);
  }
  put(map, host, n) { if (!map.has(host)) map.set(host, new Set()); map.get(host).add(n); }
  add(n, { where, hosts }) {
    if (where) this.put(this.where, JSON.stringify(where), n);
    else for (const h of hosts) this.put(this.hosts, h, n);
  }
  // Готовый вид: в таблице остаются только правила из keep, номера сдвигаются.
  pack(keep = () => true) {
    for (const [h, set] of this.except) for (const n of set) if (this.hosts.get(h)?.delete(n)) set.delete(n); // отменено для того же сайта
    const moved = new Map(); const items = [];
    const move = (set) => [...set].map((n) => {
      if (!keep(this.items[n])) return -1;
      if (!moved.has(n)) { moved.set(n, items.length); items.push(this.items[n]); }
      return moved.get(n);
    }).filter((n) => n >= 0);
    const byHost = (map) => Object.fromEntries([...map].sort(([a], [b]) => (a < b ? -1 : 1)).map(([h, set]) => [h, move(set)]).filter(([, l]) => l.length));
    const hosts = byHost(this.hosts);
    const where = [...this.where].map(([w, set]) => ({ ...JSON.parse(w), rules: move(set) })).filter((w) => w.rules.length);
    return { rules: items, hosts, where, except: byHost(this.except) };
  }
}

// ───────────── Скрытие рекламных блоков ─────────────
// Правило в таблице — это селектор; готовый CSS (есть «{»); или «?…» — для библиотеки extended-css.
class Hiding {
  table = new Table(); generic = new Set(); off = new Set(); noGeneric = new Set(); noHiding = new Set();

  read(lines) {
    for (const line of lines) {
      const allow = /^@@\|\|([a-z0-9.-]+)[\^/]?\$([a-z,~_-]+)$/.exec(line);
      if (allow) {
        const options = allow[2].split(',');
        if (options.includes('elemhide') || options.includes('document')) this.noHiding.add(allow[1]);
        else if (options.includes('generichide')) this.noGeneric.add(allow[1]);
        continue;
      }
      const rule = parseRule(line);
      if (!rule || rule.kind === '%') continue;
      const item = this.toItem(rule);
      if (!item) continue;
      const n = this.table.number(item);
      if (rule.isException) {
        if (!rule.hosts.length && !rule.where) this.off.add(item);
        for (const h of rule.hosts) this.table.put(this.table.except, h, n);
        continue;
      }
      if (rule.hosts.length || rule.where) this.table.add(n, rule);
      else this.generic.add(item);
      for (const h of rule.except) this.table.put(this.table.except, h, n);
    }
  }

  toItem({ kind, body }) {
    if (kind === '' || kind === '?') {
      if (native.selector(body)) return body;
      const css = /\{.*\}$/.test(body) ? body : body + ' { display: none !important; }';
      return native.extended(css) ? '?' + css : null;
    }
    if (/url\(|@import/i.test(body)) return null;
    if (kind === '$' && native.css(body)) return body;
    return native.extended(body) ? '?' + body : null;
  }

  pack() {
    // «:has()» в общих правилах не берём: из-за десятка таких Chrome пересчитывает всю страницу при каждом изменении.
    const generic = [...this.generic].filter((s) => !this.off.has(s) && s[0] !== '?' && !s.includes('{') && !s.includes(':has(')).sort();
    const names = generic.filter((s) => /^[.#][\w-]+$/.test(s));
    const known = new Set([...generic, ...[...this.table.hosts.values(), ...this.table.where.values()].flatMap((set) => [...set].map((n) => this.table.items[n]))]);
    return {
      names, selectors: generic.filter((s) => !/^[.#][\w-]+$/.test(s)),
      ...this.table.pack((item) => known.has(item) && !this.off.has(item)),
      noGeneric: [...this.noGeneric].sort(), noHiding: [...this.noHiding].sort()
    };
  }
}

// Проверка правил в настоящем браузере: одно непонятное испортило бы соседние.
// Сначала собираем все варианты, потом спрашиваем браузер один раз.
const native = await (async () => {
  const texts = { selector: new Set(), css: new Set(), extended: new Set() };
  const answers = {};
  const ask = (kind) => (text) => { if (answers[kind]) return answers[kind].has(text); texts[kind].add(text); return false; };
  return { selector: ask('selector'), css: ask('css'), extended: ask('extended'), texts, answers };
})();

async function checkInBrowser() {
  const { chromium } = createRequire(import.meta.url)('playwright');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.addScriptTag({ path: pkg('extended-css', 'dist/extended-css.js') });
  const good = await page.evaluate(({ selector, css, extended }) => {
    const probe = document.createDocumentFragment();
    const sheet = document.head.appendChild(document.createElement('style')).sheet;
    const works = (check) => (text) => { try { return check(text) !== false; } catch { return false; } };
    return {
      selector: selector.filter(works((s) => { if (/[{}]/.test(s)) return false; probe.querySelector(s); })),
      css: css.filter(works((s) => { sheet.insertRule(s); const ok = !!sheet.cssRules[0].cssText.replace(/\{\s*\}$/, '').includes('{'); sheet.deleteRule(0); return ok; })),
      extended: extended.filter(works((s) => { new ExtendedCss({ styleSheet: s }); }))
    };
  }, Object.fromEntries(Object.entries(native.texts).map(([k, set]) => [k, [...set]])));
  await browser.close();
  for (const [kind, list] of Object.entries(good)) native.answers[kind] = new Set(list);
  console.log('Проверка в браузере:', Object.fromEntries(Object.entries(good).map(([k, l]) => [k, `${l.length} из ${native.texts[k].size}`])));
}

// ───────────── Всплывающие вкладки ─────────────
// Адреса с пометкой $popup: вкладку, которую сайт открыл на таком адресе, фоновая часть закроет.
function readPopups(lines) {
  const hosts = new Set();
  const allowed = [];
  for (const line of lines) {
    const m = /^(@@)?\|\|([a-z0-9.-]+)([^$]*)(?:\$(.+))?$/.exec(line);
    if (!m) continue;
    const [, isException, host, rest, options = ''] = m;
    const extra = options.split(',').filter((o) => o && o !== 'popup' && o !== 'third-party');
    if (extra.length) continue;
    if (isException) allowed.push([host, rest]);
    else if (rest === '^' && options.includes('popup')) hosts.add(host);
  }
  const known = (host) => hostNames(host).some((name) => hosts.has(name));
  return {
    hosts: [...hosts].sort(),
    allowed: allowed.filter(([host]) => known(host)).map(([host, rest]) => `^https?://([^/]+\\.)?${toRegExp(host + rest)}`)
  };
}

// ───────────── Скрипты против рекламы ─────────────
// Правила «#%#»: либо вызов готовой функции библиотеки scriptlets, либо короткий собственный код.
class Scripts {
  byFunction = new Map(); // имя функции → таблица наборов аргументов

  read(lines) {
    for (const line of lines) {
      const rule = parseRule(line);
      if (!rule || rule.kind !== '%') continue;
      const call = rule.body.startsWith('//scriptlet(') ? this.parseCall(rule.body) : this.parseCode(rule.body);
      if (!call) continue;
      if (!this.byFunction.has(call.name)) this.byFunction.set(call.name, new Table());
      const table = this.byFunction.get(call.name);
      const n = table.number(call.args, JSON.stringify(call.args));
      if (rule.isException) for (const h of rule.hosts) table.put(table.except, h, n);
      else if (rule.hosts.length || rule.where) { table.add(n, rule); for (const h of rule.except) table.put(table.except, h, n); }
    }
  }
  parseCall(body) {
    const node = RuleParser.parse('#%#' + body).body.children[0];
    const [name, ...args] = node.children.map((p) => (p === null ? '' : QuoteUtils.removeQuotesAndUnescape(p.value)));
    return scriptlets.getScriptletFunction(name) ? { name, args } : null;
  }
  parseCode(body) {
    try { new Function(body); } catch { return null; }
    return /\bAG_\w+/.test(body) ? null : { name: 'code', args: [body] };
  }
}

const HEADER = `// Собрано программой tools/build-lists.mjs, руками не правится. Правила и функции: AdGuard, GPL-3.0 (см. ../SOURCES.md).\n`;
const pageUrl = `const url = new URL(/^https?:/.test(location.href) ? location.href : (location.ancestorOrigins && location.ancestorOrigins[0]) || 'http://none/');\n`;
// Аргументы вызываемой функции: первым идёт описание правила, как его передаёт сама программа AdGuard.
const runner = (name) => {
  if (name === 'code') return '(rule) => rule()';
  return `(args) => run({ name: ${JSON.stringify(name)}, args, engine: '', version: '', verbose: false, domainName: url.hostname }, args)`;
};
const rulesSource = (name, rules) => (name === 'code'
  ? `[\n${rules.map(([code]) => `() => { ${code}\n}`).join(',\n')}\n]`
  : JSON.stringify(rules));

function scriptFile(name, packed) {
  const { rules, ...where } = packed;
  return `${HEADER}(() => {
${hostNames}
${pickRules}
${pageUrl}const numbers = pickRules(${JSON.stringify(where)}, url, hostNames(url.hostname));
if (!numbers.size) return;
const rules = ${rulesSource(name, rules)};
${name === 'code' ? '' : `const run = ${scriptlets.getScriptletFunction(name)};\n`}const apply = ${runner(name)};
for (const n of numbers) try { apply(rules[n]); } catch (e) { /* правило не подошло к этой странице */ }
})();
`;
}

// Делит таблицу на две: что относится к YouTube и что ко всем остальным сайтам.
function split(table) {
  const [yt, rest] = [new Table(), new Table()];
  for (const t of [yt, rest]) { t.items = table.items; t.numbers = table.numbers; }
  for (const kind of ['hosts', 'except']) for (const [h, set] of table[kind]) (isYouTube(h) ? yt : rest)[kind].set(h, set);
  for (const [w, set] of table.where) ((JSON.parse(w).hosts || []).some(isYouTube) ? yt : rest).where.set(w, set);
  return { yt, rest };
}

function writeScripts(scripts) {
  const index = new Table();
  const youtube = [];
  for (const [name, table] of scripts.byFunction) {
    const { yt, rest } = split(table);
    const forYouTube = yt.pack();
    if (Object.keys(forYouTube.hosts).length) youtube.push([name, forYouTube]);
    const packed = rest.pack();
    if (!packed.rules.length) continue;
    writeFileSync(path.join(OUT, 'scripts', name + '.js'), scriptFile(name, packed));
    const n = index.number(name);
    for (const h of Object.keys(packed.hosts)) index.put(index.hosts, h, n);
    for (const { rules, ...w } of packed.where) index.put(index.where, JSON.stringify(w), n);
  }
  // Готовые скрипты (code) ставим последними. Один из них следит за ответами YouTube через JSON.parse и при ошибке меняет
  // способ запроса. Если поставить его раньше, он увидит каждый ответ дважды и будет пропускать способы.
  youtube.sort(([a], [b]) => (a === 'code') - (b === 'code'));
  writeFileSync(path.join(OUT, 'scripts/youtube.js'), youtube.map(([name, packed]) => scriptFile(name, packed).replace(HEADER, '')).join('').replace(/^/, HEADER));
  save('scripts.json', index.pack());
  return { files: index.items.length, sites: index.hosts.size, youtube: youtube.map(([name, p]) => `${name}: ${p.rules.length}`) };
}

// ───────────── Сборка ─────────────
const about = [];
function readList({ id, file }) {
  const raw = JSON.parse(readFileSync(pkg('dnr-rulesets', `dist/filters/chromium-mv3/declarative/ruleset_${id}/ruleset_${id}.json`), 'utf8'));
  // Исходный текст списка лежит в том же файле, нарезанный по кускам.
  const text = JSON.parse(raw.map((r) => r.metadata?.chunk ?? '').join('')).filterContent;
  const network = buildNetwork(raw);
  writeFileSync(path.join(OUT, file), '[\n' + network.map((r) => JSON.stringify(r)).join(',\n') + '\n]\n');
  const head = (field) => new RegExp(`^! ${field}: (.+)$`, 'm').exec(text)?.[1].trim();
  about.push({ title: head('Title'), version: head('Version'), updated: head('TimeUpdated'), was: raw.length, now: network.length });
  return text.split(/\r?\n/).filter((l) => l && l[0] !== '!');
}
const adLines = ADS.flatMap(readList);
const cookieLines = COOKIES.flatMap(readList);

new Hiding().read(adLines);      // первый проход только собирает тексты для проверки
new Hiding().read(cookieLines);
for (const line of [...adLines, ...cookieLines]) { // то, что не пройдёт как селектор, может подойти библиотеке
  const rule = parseRule(line);
  if (rule && rule.kind !== '%') native.texts.extended.add(/\{.*\}$/.test(rule.body) ? rule.body : rule.body + ' { display: none !important; }');
}
for (const text of [...native.texts.extended]) if (!/:(contains|-abp-|has-text|matches-|upward|xpath|nth-ancestor|remove)|remove:/.test(text)) native.texts.extended.delete(text);
await checkInBrowser();

const ads = new Hiding(); ads.read(adLines);
const cookies = new Hiding(); cookies.read(cookieLines);
const packedAds = ads.pack(); save('hiding.json', packedAds);
const packedCookies = cookies.pack(); save('cookies.json', packedCookies);

const popups = readPopups(adLines); save('popups.json', popups);

const scripts = new Scripts(); scripts.read(adLines);
const scriptStats = writeScripts(scripts);

for (const file of usedStubs) copyFileSync(pkg('scriptlets', 'dist/redirect-files', file), path.join(OUT, 'stubs', file));
copyFileSync(pkg('extended-css', 'dist/extended-css.min.js'), path.join(OUT, 'extended-css.js'));
copyFileSync(pkg('dnr-rulesets', 'LICENSE'), path.join(ROOT, 'LICENSE'));

writeFileSync(path.join(OUT, 'SOURCES.md'), `# Откуда эти файлы

Папка \`lists/\` собрана программой \`tools/build-lists.mjs\`, руками её не правят.

${about.map((a) => `- **${a.title}** ${a.version}, обновлён ${a.updated}. Сетевых правил: ${a.was}, после сжатия ${a.now}.`).join('\n')}

| Что | Пакет npm | Исходники |
| --- | --- | --- |
| Правила | \`@adguard/dnr-rulesets\` ${version('dnr-rulesets')} | https://github.com/AdguardTeam/AdguardFilters, https://easylist.to |
| \`scripts/\`, \`stubs/\` | \`@adguard/scriptlets\` ${version('scriptlets')} | https://github.com/AdguardTeam/Scriptlets |
| \`extended-css.js\` | \`@adguard/extended-css\` ${version('extended-css')} | https://github.com/AdguardTeam/ExtendedCss |
| \`scripts/twitch.js\` | нет, берётся из GitHub | https://github.com/Helli24/TwitchAdSolutions, лицензия MIT; версия записана в начале файла |

Лицензия: GPL-3.0, текст в файле \`../LICENSE\`.
`);
rmSync(tmp, { recursive: true, force: true });
await import('./build-twitch.mjs');

const size = (p) => ({ names: p.names.length, selectors: p.selectors.length, rules: p.rules.length, extended: p.rules.filter((r) => r[0] === '?').length, css: p.rules.filter((r) => r[0] !== '?' && r.includes('{')).length, sites: Object.keys(p.hosts).length, where: p.where.length });
console.log(about);
console.log('Реклама:', size(packedAds));
console.log('Cookie:', size(packedCookies));
console.log('Всплывающие вкладки:', popups.hosts.length, 'исключений:', popups.allowed.length);
console.log('Скрипты:', scriptStats, 'заглушек:', readdirSync(path.join(OUT, 'stubs')).length);
