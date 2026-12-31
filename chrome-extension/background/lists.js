// Что из списков lists/ относится к конкретной странице.
import { hostNames, pickRules } from './match.js';

// Файлы большие, поэтому читаем каждый один раз и только когда понадобился.
const files = new Map();
function load(name) {
  if (!files.has(name)) {
    files.set(name, fetch(chrome.runtime.getURL(`lists/${name}.json`)).then((r) => r.json()).then((list) => {
      for (const field of ['names', 'noGeneric', 'noHiding']) if (list[field]) list[field] = new Set(list[field]);
      if (name === 'popups') list.hosts = new Set(list.hosts);
      return list;
    }));
  }
  return files.get(name);
}

const HIDE = '{display:none!important}\n';
const toCss = (rule) => (rule.includes('{') ? rule + '\n' : rule + HIDE);

async function open(name, address) {
  const list = await load(name);
  const url = new URL(address);
  const names = hostNames(url.hostname);
  const except = new Set(names.flatMap((n) => list.except[n] || []).map((i) => list.rules[i]));
  return {
    list, except,
    rules: [...pickRules(list, url, names)].map((i) => list.rules[i]),
    noGeneric: names.some((n) => list.noGeneric.has(n)),
    noHiding: names.some((n) => list.noHiding.has(n))
  };
}

// Стили, которые прячут рекламу на странице. Правила с «?» умеет только библиотека extended-css.
export async function hidingFor(address, isTopFrame) {
  const page = await open('hiding', address);
  if (page.noHiding) return { css: '', extended: [] };
  const plain = page.rules.filter((r) => r[0] !== '?');
  if (isTopFrame && !page.noGeneric) plain.push(...page.list.selectors.filter((s) => !page.except.has(s)));
  return { css: plain.map(toCss).join(''), extended: page.rules.filter((r) => r[0] === '?').map((r) => r.slice(1)) };
}

// Общие правила вида «.класс» и «#id»: страница присылает свои имена, отвечаем, какие из них рекламные.
export async function hidingForNames(address, names) {
  const page = await open('hiding', address);
  if (page.noHiding || page.noGeneric) return null;
  return names.filter((n) => page.list.names.has(n) && !page.except.has(n)).map(toCss).join('');
}

// Окна про cookie на этом сайте и стили, которые после их скрытия возвращают прокрутку.
export async function cookieNoticesFor(address) {
  const page = await open('cookies', address);
  if (page.noHiding) return { notices: [], css: '' };
  const plain = page.rules.filter((r) => r[0] !== '?');
  const notices = plain.filter((r) => !r.includes('{'));
  if (!page.noGeneric) notices.push(...page.list.selectors.filter((s) => !page.except.has(s)));
  return { notices, css: plain.filter((r) => r.includes('{')).join('\n') };
}

// То же для общих имён: какие из присланных страницей классов и id — окна про cookie.
export async function cookieNoticesForNames(address, names) {
  const page = await open('cookies', address);
  if (page.noHiding || page.noGeneric) return [];
  return names.filter((n) => page.list.names.has(n) && !page.except.has(n));
}

// Ведёт ли адрес на страницу рекламной сети (для вкладок, которые сайт открыл сам).
export async function isAdPopup(address) {
  const { hosts, allowed } = await load('popups');
  return hostNames(new URL(address).hostname).some((n) => hosts.has(n)) && !allowed.some((pattern) => new RegExp(pattern).test(address));
}

// Файлы со скриптами против рекламы, которые нужны этому сайту.
export async function scriptsFor(address) {
  const list = await load('scripts');
  const url = new URL(address);
  return [...pickRules(list, url, hostNames(url.hostname))].map((i) => `lists/scripts/${list.rules[i]}.js`);
}
