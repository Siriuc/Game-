# Откуда эти файлы

Папка `lists/` собрана программой `tools/build-lists.mjs`, руками её не правят.

- **AdGuard Base filter** 2.5.14.63, обновлён 2026-12-27T23:08:26+00:00. Сетевых правил: 82972, после сжатия 13609.
- **AdGuard Russian filter** 2.1.10.45, обновлён 2026-12-25T17:08:02+00:00. Сетевых правил: 6038, после сжатия 4284.
- **AdGuard Cookie Notices filter** 2.1.2.99, обновлён 2026-12-27T23:07:51+00:00. Сетевых правил: 2982, после сжатия 2746.

| Что | Пакет npm | Исходники |
| --- | --- | --- |
| Правила | `@adguard/dnr-rulesets` 7.0.20261228003845 | https://github.com/AdguardTeam/AdguardFilters, https://easylist.to |
| `scripts/`, `stubs/` | `@adguard/scriptlets` 3.0.2 | https://github.com/AdguardTeam/Scriptlets |
| `extended-css.js` | `@adguard/extended-css` 2.3.0 | https://github.com/AdguardTeam/ExtendedCss |
| `scripts/twitch.js` | нет, берётся из GitHub | https://github.com/Helli24/TwitchAdSolutions, лицензия MIT; версия записана в начале файла |

Лицензия: GPL-3.0, текст в файле `../LICENSE`.
