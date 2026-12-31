// Подходит ли правило из списка к адресу страницы.
// Этот же код tools/build-lists.mjs вставляет в файлы lists/scripts/*.js.

// Все имена, под которыми сайт может стоять в списках. Для news.example.co.uk это
// news.example.co.uk, example.co.uk, … и варианты «с любым окончанием»: news.example.*, example.*
export function hostNames(host) {
  const parts = host.split('.');
  const names = parts.map((_, i) => parts.slice(i).join('.'));
  const endings = parts.length > 2 && parts[parts.length - 2].length <= 3 ? [1, 2] : [1]; // .ru или .co.uk
  for (const n of endings) {
    for (let i = 0; i < parts.length - n; i++) names.push(parts.slice(i, -n).join('.') + '.*');
  }
  return names;
}

// Номера правил для страницы: по имени сайта и по особым условиям (where), минус исключения.
export function pickRules(list, url, names) {
  const picked = new Set();
  for (const name of names) for (const i of list.hosts[name] || []) picked.add(i);
  for (const { hosts, domain, path, address, rules } of list.where) {
    if (hosts && !hosts.some((h) => names.includes(h))) continue;
    if (domain && !new RegExp(domain).test(url.hostname)) continue;
    if (path && !new RegExp(path).test(url.pathname + url.search)) continue;
    if (address && !new RegExp(address).test(url.href)) continue;
    for (const i of rules) picked.add(i);
  }
  for (const name of names) for (const i of list.except[name] || []) picked.delete(i);
  return picked;
}
