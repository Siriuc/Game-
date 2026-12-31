// Собирает lists/scripts/twitch.js: скрипт vaft против рекламы на Twitch плюс наши правки.
//
// Чтобы обновить: найдите свежую версию на https://github.com/Helli24/TwitchAdSolutions/commits/master,
// запишите её в COMMIT и запустите   node chrome-extension/tools/build-twitch.mjs
// Скрипт работает внутри страницы Twitch, где вы вошли в аккаунт. Поэтому версия закреплена:
// прежде чем поднять её, прочитайте, что изменилось.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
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
const before = (place, text) => replace(place, text + place);
const after = (place, text) => replace(place, place + text);
const cut = (first, last) => { const a = spot(first), b = spot(last) + last.length; code = code.slice(0, a) + code.slice(b); };

// 1. Не спрашиваем GitHub о новых версиях: скрипт обращается только к серверам Twitch.
cut('    // Fork (68.16.1): update notice.', "    const UpdateCheckCacheKey = 'twitchAdSolutions_updateCheckCache';\n");
cut('    function updateNoticeFor(latest, ourVersion) {', '    checkForUpdate();\n');

// 2. Если реклама идёт во всех копиях, показываем запись этого же эфира, а не замершую картинку.
replace('scope.LiveRecordingBackup = false;//', 'scope.LiveRecordingBackup = true;// Включено нашей правкой.');
replace('scope.LiveRecordingMaxWaitMs = 2500;', 'scope.LiveRecordingMaxWaitMs = 1500;');

// 3. Счётчик рекламных пауз для окошка расширения (content/twitch.js).
replace("startSwitchPlaybackDiag(e.data.hasAds ? 'ad start' : 'ad end');",
  "startSwitchPlaybackDiag(e.data.hasAds ? 'ad start' : 'ad end');\n" +
  "                            if (e.data.hasAds) document.dispatchEvent(new Event('cb-twitch-ad'));");

// 4. Подпись на плеере: по-русски и только по делу. Эфир идёт — исчезает через 8 секунд, картинка ждёт — остаётся.
replace(code.slice(spot('    function adblockBannerText(data) {'), spot('    function updateAdblockBanner(data) {')),
  `    function adblockBannerText(data) {
        if (data.liveRecording) return 'Идёт реклама Twitch, поэтому показываем запись этого эфира. Она немного отстаёт.';
        if (isWaitingForStream(data)) return 'Идёт реклама Twitch. Ждём эфир без неё, картинка скоро вернётся.';
        return 'Реклама Twitch вырезана.' + (data.lowQuality ? ' Пока она идёт, качество ниже обычного.' : '');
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

// 5. Качество не падает: сначала ищем чистую копию эфира в том же качестве, и только потом vaft ищет в 360p.
//    Сами функции лежат в twitch-quality.js, здесь — места, где vaft их вызывает.
const quality = readFileSync(path.join(import.meta.dirname, 'twitch-quality.js'), 'utf8');
const names = [...quality.split('// ───────────── На странице')[0].matchAll(/^(?:async )?function (\w+)/gm)].map((found) => found[1]);
before('    // Find the closest matching stream URL for a given resolution from a master m3u8\n', quality.trim().replace(/^(?=.)/gm, '    ') + '\n');
after('                    ${getStreamUrlForResolution.toString()}\n', names.map((name) => `                    \${${name}.toString()}\n`).join(''));
after('        scope.StreamInfoMaxAgeMs = 30 * 60 * 1000;\n', `        // Наша правка: качество во время рекламной паузы
        scope.RecordingBeforeLowQuality = !scope.cbTwitchLive;// нет чистой копии в том же качестве: запись эфира вместо эфира в 360p
        scope.AskedPieces = new Set();// адреса кусочков, которые плеер попросил последними
        scope.FullQualityWaitMs = 1000;// сколько ждём чистую копию, прежде чем vaft начнёт искать в 360p
        scope.FullQualityMoreMs = 400;// и ещё столько, если vaft уже нашёл 360p, а копии пока не ответили
        scope.FullQualityRenewMs = 60000;// копию с рекламой открываем заново не чаще
        scope.FullQualityRetryMs = 10000;// после ошибки пробуем снова через
        scope.QualityHoldMs = 15000;// столько после перезапуска плеер получает прежнее качество
        scope.RecordingHoldMs = 25000;// в записи кусочки по 10 секунд, поэтому дольше
        scope.RecordingDelayMs = 2500;// за это время плеер замечает новый кусочек записи и скачивает его
        scope.RecordingShortMs = 15000;// сколько после рекламы ждём, пока запись дойдёт до эфира
`);
after('                    LiveRecordingBackup = ${LiveRecordingBackup};\n', '                    RecordingBeforeLowQuality = ${RecordingBeforeLowQuality};\n');
after('            ReloadTimestamps: [],\n', `            // Наша правка: качество во время рекламной паузы
            FullQualityCopies: Object.create(null),// открытые копии эфира в полном качестве
            PlayingCopy: null,// копия, которую сейчас получает плеер
            CleanBreak: true,// в эту паузу картинка шла без дыр и повторов: перезапуск плеера не нужен
            LowQualityShown: false,// в эту паузу уже показывали 360p
            WatchedQuality: null,// качество, которое зритель получал последним
            QualityHold: null,// { quality, until, steady }: какое качество отдавать плееру и до какого времени (см. keepWatchedQuality)
            KeepQualityAtReload: false,// перезапуск после паузы отложен: вкладка скрыта
            AdNotYet: false,// реклама объявлена, но её кусочков в списке ещё нет: эфир продолжается
            GivenLiveAt: 0,// когда плеер последний раз получил сам эфир
            LiveEdge: null,// { live, at }: самый новый кусочек эфира и когда он появился
            LiveClock: null,// { exact, starts, last }: на какой секунде трансляции начинается каждый кусочек эфира
            RecordingTail: null,// последние кусочки записи, пока плеер их доигрывает после паузы
`);
// Эти же копии vaft пробовал по очереди и после 360p, теперь их ищем мы.
replace('scope.AndroidBackups = true;//', 'scope.AndroidBackups = false;// Выключено нашей правкой.');
replace('scope.SitePs4Backup = true;//', 'scope.SitePs4Backup = false;// Выключено нашей правкой.');

// Поиск. Начинается уже по объявлению рекламы. Если до неё ещё есть время, а копии не ответили, отдаём эфир как есть.
before('            // Post-ad reload-loop guard: at end of break, IsUsingModifiedM3U8 is reset to false.\n', `            const qualitySearch = streamInfo.ActiveLiveRecording ? null : searchFullQuality(streamInfo, currentResolution, realFetch);
            let fullQuality = qualitySearch && await qualitySearch.within(FullQualityWaitMs);
            if (!qualitySearch || streamInfo.LastServedBackupM3U8 || !readPieces(textStr).pop()?.isLive) {
                streamInfo.AdNotYet = false;
            }
            if (streamInfo.AdNotYet && !fullQuality && (!qualitySearch.over || (!isEnhanced && recordingIsReady(streamInfo)))) {
                if (qualitySearch.over) {
                    expectRecording(streamInfo, url, textStr, realFetch).catch(() => {});
                }
                streamInfo.GivenLiveAt = Date.now();
                return withRecordingTail(streamInfo, alignReturnFromBackup(withoutComingAd(textStr), streamInfo));
            }
            streamInfo.RecordingTail = null;
`);
replace('&& !streamInfo.IsUsingModifiedM3U8 && !recentlyReloaded) {\n', '&& !streamInfo.IsUsingModifiedM3U8 && !recentlyReloaded && !fullQuality) {\n                streamInfo.CleanBreak = false;\n');
before('            // Sticky CSAI fast path: if a prior poll in THIS break already confirmed the break\n', `            if (qualitySearch && qualitySearch.over && RecordingBeforeLowQuality && LiveRecordingBackup && !isEnhanced && !streamInfo.LowQualityShown && streamInfo.IsShowingAd) {
                const recordingM3u8 = await playLiveRecording(streamInfo, url, textStr, realFetch);
                if (recordingM3u8) {
                    return recordingM3u8;
                }
            }
            if (!fullQuality && streamInfo.PlayingCopy) {
                streamInfo.ActiveBackupWasClean = false;// vaft не должен открывать эту копию сам
            }
`);
replace('const backupSearch = await beginBackupSearch(streamInfo, BackupSearchMaxWaitMs);', 'const backupSearch = fullQuality ? null : await beginBackupSearch(streamInfo, BackupSearchMaxWaitMs);');
replace('            let backupM3u8 = null;\n            try {\n', '            let backupM3u8 = fullQuality ? fullQuality.m3u8 : null;\n            try {\n');
replace('                let backupPlayerType = null;\n', '                let backupPlayerType = fullQuality ? fullQuality.copy.type : null;\n');
before('                // Picture-by-picture was the last type and did not give a clean playlist: commit the last other ad-laden\n', `                if (!fullQuality && qualitySearch && (fullQuality = await qualitySearch.within(FullQualityMoreMs))) {
                    backupPlayerType = fullQuality.copy.type;
                    backupM3u8 = fullQuality.m3u8;
                }
                const playingCopy = fullQuality ? fullQuality.copy : null;
                if (streamInfo.PlayingCopy !== playingCopy) {
                    streamInfo.PlayingCopy = playingCopy;
                    streamInfo.BackupSequenceOffset = null;// у другой копии свои номера кусочков
                }
`);
replace(`const backupSignedOut = useSignedOutBackupToken(streamInfo);
                    // Fork (68.21.0): the same type`, `const backupSignedOut = fullQuality ? fullQuality.copy.signedOut : useSignedOutBackupToken(streamInfo);
                    // Fork (68.21.0): the same type`);
after('                    servedBackupType = backupPlayerType;\n', `                    servedLowQuality = !fullQuality && !sameQualityUrl(streamInfo.BackupEncodingsM3U8Cache[backupPlayerType], currentResolution);
                    if (servedLowQuality) {
                        streamInfo.LowQualityShown = true;
                    }
`);
replace('const stripEnhanced = isEnhanced && streamInfo.ModifiedM3U8;', 'const stripEnhanced = isEnhanced && streamInfo.ModifiedM3U8 && !fullQuality;');
after('                    noteSegmentFetch(url, Date.now());\n', `                    if (!options || !options.cbOwnRequest) {
                        AskedPieces.add(url);
                        if (AskedPieces.size > 60) AskedPieces.delete(AskedPieces.values().next().value);
                    }
`);
before('                    return new Response(BLANK_MP4);\n', `                    if (!options || !options.cbOwnRequest) {
                        noteBlankPiece();
                    }
`);
replace('fetch(lines[i + 1]).then((response) => response.blob())', 'fetch(lines[i + 1], { cbOwnRequest: true }).then((response) => response.blob())');
before('        if (HasTriggeredPlayerReload) {\n', `        if (!streamInfo.IsShowingAd || streamInfo.PlayingCopy || streamInfo.ActiveLiveRecording) {
            streamInfo.WatchedQuality = streamInfo.Urls[url] || streamInfo.WatchedQuality;
        }
`);
after('// Fork: a search still in flight from the previous break must not carry this over\n', `                streamInfo.CleanBreak = true;
                streamInfo.LowQualityShown = false;
                streamInfo.AdNotYet = true;
`);

// Точный стык: номера кусочков эфира вместо их времени. Общий счёт Twitch при этом не трогаем.
before('        return { offset: offset, nativeInfo: nativeInfo, backupInfo: backupInfo };\n    }\n', `        const exact = aheadOfLive(nativeM3u8) - aheadOfLive(backupM3u8);
        if (Math.abs(exact - (nativeInfo.last - backupInfo.last) + steps) <= 2) {
            return { offset: exact, exact: true, nativeInfo: nativeInfo, backupInfo: backupInfo };
        }
`);
replace("return { offset: fromServed.offset, reference: 'served'", "return { offset: fromServed.offset, exact: fromServed.exact, reference: 'served'");
replace("return { offset: fromNative.offset, reference: 'native'", "return { offset: fromNative.offset, exact: fromNative.exact, reference: 'native'");
after('                                streamInfo.BackupSequenceOffset = offset;\n', `                                if (!alignment.exact && (streamInfo.LastCleanNativeM3U8 || streamInfo.LastServedBackupM3U8)) {
                                    streamInfo.CleanBreak = false;
                                }
`);
after('        const alignment = getBackupSequenceOffset(served, textStr, true);\n', `        if (!alignment.exact) {
            streamInfo.CleanBreak = false;
        }
`);
after('        let droppedDiscontinuities = 0;\n', '        let droppedLive = 0;\n');
before("                    if (tag.startsWith('#EXTINF') || tag.startsWith('#EXT-X-PROGRAM-DATE-TIME') || tag.startsWith('#EXT-X-BYTERANGE')) {\n", `                    if (tag.startsWith('#EXTINF') && tag.includes(',live') && kept.some((other) => other.startsWith('#EXT-X-TWITCH-LIVE-SEQUENCE:'))) {
                        droppedLive++;
                    }
`);
replace("'#EXT-X-TWITCH-LIVE-SEQUENCE:' + renumber(seq))", "'#EXT-X-TWITCH-LIVE-SEQUENCE:' + (parseInt(seq) + droppedLive))");

// Шёл эфир в 360p: возвращаемся к своему, как только после рекламы в нём есть два кусочка, а не четыре. В записи ждём четыре:
// если стык окажется неточным, плеер перезапустится, и для старта ему нужен запас.
replace('getLiveMarkerAdOver(textStr, 4);', 'getLiveMarkerAdOver(textStr, streamInfo.LowQualityShown && !streamInfo.ActiveLiveRecording ? 2 : 4);');
// Конец паузы: если картинка шла без дыр и повторов, плеер просто продолжает играть.
after('        } else if (streamInfo.IsShowingAd) {\n', `            if (!streamInfo.ActiveLiveRecording) {
                textStr = alignReturnFromBackup(textStr, streamInfo);
            }
`);
before('                streamInfo.IsShowingAd = false;\n                streamInfo.IsStrippingAdSegments = false;\n', `                if (streamInfo.TotalAllStrippedPolls > 0) {
                    streamInfo.CleanBreak = false;
                }
                streamInfo.KeepQualityAtReload = !streamInfo.CleanBreak;
                if (!streamInfo.CleanBreak) {
                    keepWatchedQuality(streamInfo, QualityHoldMs);
                }
                forgetCopies(streamInfo);
`);
before('                // CSAI-only ad break: no segments were stripped — skip reload entirely.\n', `                } else if (streamInfo.CleanBreak) {
                    console.log('[AD DEBUG] No holes and no repeats in the picture during this break — the player goes on without a reload');
`);

// Перезапуск плеера: первые секунды отдаём качество, которое было до рекламы.
after('                            HasTriggeredPlayerReload = true;\n', `                            for (const name in StreamInfos) {
                                if (StreamInfos[name].IsShowingAd || StreamInfos[name].KeepQualityAtReload) {
                                    StreamInfos[name].KeepQualityAtReload = false;
                                    keepWatchedQuality(StreamInfos[name], QualityHoldMs);
                                }
                            }
`);

// Запись эфира: включается без перезапуска плеера и так же без шва переходит обратно в эфир.
replace('scope.LiveRecordingReadMs = 4000;//', 'scope.LiveRecordingReadMs = 900;// Изменено нашей правкой.');
replace('if (last && Date.now() - last.at < LiveRecordingReadMs) {', 'if (last && (Date.now() - last.at < LiveRecordingReadMs || Date.now() < (streamInfo.ActiveLiveRecording?.quietUntil || 0))) {');
after('                active.count = parsed.segments.length;\n                active.grownAt = Date.now();\n', `                active.quietUntil = Date.now() + 8500;// следующий кусочек записи появится через 10 секунд, раньше список не нужен
                active.due = recordingDueAfter(active.due, active.join + 1 - parsed.segments.length);// join — номер кусочка, с которого запись продолжает эфир
`);
replace('elapsed: elapsed, start: pdt, end: pdt + duration * 1000 }', 'elapsed: elapsed, duration: duration, start: pdt, end: pdt + duration * 1000 }');
after('                lastNumber: -1,\n                lastEnd: NaN\n            };\n', `            // Плеер держит чистый эфир: запись продолжает его без шва. Держит вырезанную рекламу или ничего: перезапуск.
            const given = streamInfo.LastServedBackupM3U8 || (streamInfo.GivenLiveAt > (streamInfo.LastPlayerReload || 0) ? textStr : '');
            const continued = given && streamInfo.CleanBreak && !streamInfo.TotalAllStrippedPolls ? planRecording(streamInfo, given, parsed.segments) : null;
            Object.assign(active, continued || { due: recordingDueAfter({ every: parsed.segments[parsed.segments.length - 1].duration * 1000 }, 0) });
            if (!continued) {
                streamInfo.CleanBreak = false;
            }
            keepWatchedQuality(streamInfo, RecordingHoldMs, !!continued);
`);
replace('            if (streamInfo.LastServedBackupM3U8 || streamInfo.LastCleanNativePlaylistAt || streamInfo.TotalAllStrippedPolls > 0) {\n', '            if (!continued && (streamInfo.LastServedBackupM3U8 || streamInfo.GivenLiveAt || streamInfo.TotalAllStrippedPolls > 0)) {\n');
after('            allBackupsAdLaden: true,// no loading-circle reload: it would only start another preroll\n', '            recordingDue: active.due,\n');
after('                        updateAdblockBanner(e.data);\n', '                        recordingDue = e.data.liveRecording ? e.data.recordingDue : null;\n');
before("                    } else if (e.data.key == 'RecentRequests') {\n", "                    } else if (e.data.key == 'RecordingDue') {\n                        recordingDue = e.data.value;\n");
before('    hookWindowWorker();\n    hookFetch();\n', "    for (const event of ['timeupdate', 'waiting', 'pause']) document.addEventListener(event, keepRecordingMoving, true);\n");
replace('        return buildLiveRecordingPlaylist(parsed, active);\n', '        return recordingList(streamInfo, parsed, active);\n');
before('        if (streamInfo.ReturnSequenceOffset) {\n            textStr = shiftMediaSequence', '        noteLiveClock(streamInfo, textStr);\n');
after('            streamInfo.ReturnSequenceOffset = 0;\n            streamInfo.LastServedBackupM3U8 = null;\n', '            streamInfo.RecordingTail = null;\n');
replace('            if (streamInfo.CleanPlaylistCount >= 3 || !hasLiveSegments || slowPathReady || recordingEndReady) {\n', '            if (!recordingFallsShort(streamInfo, textStr) && (streamInfo.CleanPlaylistCount >= 3 || !hasLiveSegments || slowPathReady || recordingEndReady)) {\n');
replace('                if (streamInfo.ActiveLiveRecording) {\n                    // Fork (68.24.0): the player is behind live on the recording; only a new player gets it back to live\n', `                const joined = streamInfo.ActiveLiveRecording && joinLive(streamInfo, textStr);
                if (joined) {
                    textStr = joined;
                } else if (streamInfo.ActiveLiveRecording) {
                    // Fork (68.24.0): the player is behind live on the recording; only a new player gets it back to live
`);
replace('        return alignReturnFromBackup(textStr, streamInfo);\n    }\n', `        if (!streamInfo.IsShowingAd) {
            streamInfo.GivenLiveAt = Date.now();
        }
        return withRecordingTail(streamInfo, alignReturnFromBackup(textStr, streamInfo));
    }
`);
after("                if (url.endsWith('m3u8')) {\n", `                    const askedUrl = url;
                    url = heldQualityUrl(url);
`);
replace(`                        realFetch(url, options).then(function(response) {
                            processAfter(response);
                        })['catch'](function(err) {
                            reject(err);
                        });
                    });
                } else if (url.includes('/channel/hls/')`, `                        realFetch(url, options).then(async function(response) {
                            if (response.status !== 200 && url !== askedUrl) {
                                StreamInfosByUrl[url].QualityHold = null;
                                url = askedUrl;
                                response = await realFetch(url, options);
                            }
                            processAfter(response);
                        })['catch'](function(err) {
                            reject(err);
                        });
                    });
                } else if (url.includes('/channel/hls/')`);

// Подпись на плеере знает, упало ли качество.
after('        let servedBackupType = null;', ' let servedLowQuality = false;');
replace('            allBackupsAdLaden: streamInfo.IsShowingAd && streamInfo.AllBackupsAdLaden === true\n', '            allBackupsAdLaden: streamInfo.IsShowingAd && streamInfo.AllBackupsAdLaden === true,\n            lowQuality: servedLowQuality\n');

const header = `// Скрипт vaft против рекламы на Twitch: ${REPO}
// Версия ${/@version\s+(\S+)/.exec(code)[1]}, коммит ${COMMIT}.
// Собрано программой tools/build-twitch.mjs, руками не правится: наши правки перечислены там.
//
${license.split('\n').map((line) => ('// ' + line).trimEnd()).join('\n')}

`;
writeFileSync(OUT, header + code.slice(code.indexOf('(function() {')));
console.log('Twitch:', /ourTwitchAdSolutionsVersionName = '([^']+)'/.exec(code)[1], (header.length + code.length) >> 10, 'КБ');
