// Собирает lists/scripts/twitch.js: скрипт vaft против рекламы на Twitch плюс наши правки.
//
// Чтобы обновить: найдите свежую версию на https://github.com/Helli24/TwitchAdSolutions/commits/master,
// запишите её в COMMIT и запустите   node chrome-extension/tools/build-twitch.mjs
// Скрипт работает внутри страницы Twitch, где вы вошли в аккаунт. Поэтому версия закреплена:
// прежде чем поднять её, прочитайте, что изменилось.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const REPO = 'https://github.com/Helli24/TwitchAdSolutions';
const COMMIT = '14537d11ef6c47e1527e1ac54057a5586ab8e30b';
const OUT = path.resolve(import.meta.dirname, '../lists/scripts/twitch.js');

const tmp = mkdtempSync(path.join(tmpdir(), 'twitch-'));
const git = (...args) => execFileSync('git', args, { cwd: tmp, encoding: 'utf8', maxBuffer: 1e8 });
git('init', '-q');
git('fetch', '-q', '--depth', '1', REPO, COMMIT);
let code = git('show', 'FETCH_HEAD:vaft/vaft.user.js');
const license = git('show', 'FETCH_HEAD:LICENSE').trim();
rmSync(tmp, { recursive: true, force: true });

// Каждая правка обязана найти своё место ровно один раз. Не нашла — код изменился, смотрим руками.
const spot = (text) => {
  const at = code.indexOf(text);
  if (at < 0 || code.indexOf(text, at + 1) >= 0) throw new Error('Правка не подходит к этой версии vaft:\n' + text);
  return at;
};
const replace = (from, to) => { const at = spot(from); code = code.slice(0, at) + to + code.slice(at + from.length); };
const cut = (first, last) => { const a = spot(first), b = spot(last) + last.length; code = code.slice(0, a) + code.slice(b); };

// 1. Не спрашиваем GitHub о новых версиях: скрипт обращается только к серверам Twitch.
cut('    // Fork (68.16.1): update notice.', "    const UpdateCheckCacheKey = 'twitchAdSolutions_updateCheckCache';\n");
cut('    function updateNoticeFor(latest, ourVersion) {', '    checkForUpdate();\n');

// 2. Если реклама идёт во всех потоках, показываем запись этого же эфира, а не замершую картинку.
replace('scope.LiveRecordingBackup = false;//', 'scope.LiveRecordingBackup = true;// Включено нашей правкой.');

// 3. Счётчик рекламных пауз для окошка расширения (content/twitch.js).
replace("startSwitchPlaybackDiag(e.data.hasAds ? 'ad start' : 'ad end');",
  "startSwitchPlaybackDiag(e.data.hasAds ? 'ad start' : 'ad end');\n" +
  "                            if (e.data.hasAds) document.dispatchEvent(new Event('cb-twitch-ad'));");

// 4. Подпись на плеере: по-русски и только по делу. Эфир идёт — исчезает через 8 секунд, картинка ждёт — остаётся.
replace(code.slice(spot('    function adblockBannerText(data) {'), spot('    function updateAdblockBanner(data) {')),
  `    function adblockBannerText(data) {
        if (data.liveRecording) return 'Идёт реклама Twitch, поэтому показываем запись этого эфира. Она немного отстаёт.';
        if (isWaitingForStream(data)) return 'Идёт реклама Twitch. Ждём эфир без неё, картинка скоро вернётся.';
        return 'Реклама Twitch вырезана. Пока она идёт, качество может быть ниже.';
    }
    function isWaitingForStream(data) {
        const video = getPlayerVideoElement();
        return !video || video.readyState < 2 || data.allBackupsAdLaden || (data.isStrippingAdSegments && !data.activeBackupPlayerType);
    }
`);
replace('style="color: white; background-color: rgba(0, 0, 0, 0.8); position: absolute; top: 0px; left: 0px; padding: 5px;"',
  'style="color: white; background-color: rgba(0, 0, 0, 0.8); position: absolute; top: 10px; left: 10px; padding: 6px 10px; border-radius: 6px; pointer-events: none;"');
replace("adBlockDiv.style.display = data.hasAds && playerBufferState.isLive ? 'block' : 'none';",
  `const text = data.hasAds && playerBufferState.isLive ? adblockBannerText(data) : '';
                if (text !== adBlockDiv.shownText) {
                    adBlockDiv.shownText = text;
                    adBlockDiv.shownAt = Date.now();
                }
                const keep = data.liveRecording || isWaitingForStream(data) || Date.now() - adBlockDiv.shownAt < 8000;
                adBlockDiv.style.display = text && keep ? 'block' : 'none';`);

const header = `// Скрипт vaft против рекламы на Twitch: ${REPO}
// Версия ${/@version\s+(\S+)/.exec(code)[1]}, коммит ${COMMIT}.
// Собрано программой tools/build-twitch.mjs, руками не правится: наши правки перечислены там.
//
${license.split('\n').map((line) => ('// ' + line).trimEnd()).join('\n')}

`;
writeFileSync(OUT, header + code.slice(code.indexOf('(function() {')));
console.log('Twitch:', /ourTwitchAdSolutionsVersionName = '([^']+)'/.exec(code)[1], (header.length + code.length) >> 10, 'КБ');
