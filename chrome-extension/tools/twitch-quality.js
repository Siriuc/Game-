// Наша часть скрипта для Twitch: не терять качество, пока идёт рекламная пауза, и сразу после неё.
// tools/build-twitch.mjs вставляет эти функции внутрь vaft. Они работают в фоновом потоке плеера рядом с его функциями
// и пользуются ими: getAccessToken, applyBackupPlaySession, parseAttributes, videoCodecFamily, backupPlaylistHasAds, shiftMediaSequence.

// ───────────── Копии эфира в полном качестве ─────────────
// Один и тот же эфир Twitch отдаёт разным приложениям, а рекламу вклеивает не всем. По замерам Purple AdBlock у зрителя,
// который вошёл в аккаунт, чище всего копия для Android; по замерам twizen в первую рекламу на канале — копия для PS4.

function fullQualityCopies(streamInfo) {
    const signedIn = /^OAuth\s+(?!undefined)\S/.test(AuthorizationHeader || '');
    const justOpened = !streamInfo.IsMidroll || Date.now() - streamInfo.CreatedAt < ColdStartWindowMs;
    const kinds = [];
    if (signedIn) kinds.push(['site-android', false]);
    kinds.push(['site-android', true]);
    if (justOpened) kinds.push(['site-PS4', true]);
    return kinds.map(([type, signedOut]) => {
        const name = type + (signedOut ? ' без входа' : ' со входом');
        return (streamInfo.FullQualityCopies[name] ??= { name, type, signedOut, master: null, opening: null, openedAt: 0, failedAt: 0, state: '' });
    });
}

async function openCopy(streamInfo, copy, realFetch) {
    const answer = await getAccessToken(streamInfo.ChannelName, copy.type, copy.signedOut);
    const body = answer.status === 200 ? await answer.json() : null;
    const token = body?.data?.streamPlaybackAccessToken || body?.streamPlaybackAccessToken;
    if (!token) throw new Error('Twitch не дал пропуск, HTTP ' + answer.status);
    const address = new URL('https://usher.ttvnw.net/api/' + (V2API ? 'v2/' : '') + 'channel/hls/' + streamInfo.ChannelName + '.m3u8' + streamInfo.UsherParams);
    address.searchParams.set('sig', token.signature);
    address.searchParams.set('token', token.value);
    address.searchParams.set('player_type', parseBackupCandidate(copy.type).playerType);
    const list = await realFetch(applyBackupPlaySession(address, copy.signedOut).href);
    if (list.status !== 200) throw new Error('список качеств не открылся, HTTP ' + list.status);
    copy.master = await list.text();
    copy.openedAt = Date.now();
}

// Список кусочков копии, если рекламы в нём нет, иначе null. Почему null — в copy.state.
async function readCopy(streamInfo, copy, quality, realFetch) {
    if (copy.state === 'failed' && Date.now() - copy.failedAt < FullQualityRetryMs) return null;
    try {
        // Реклама в копии идёт больше минуты: пробуем открыть новую.
        if (copy.state === 'ads' && Date.now() - copy.openedAt > FullQualityRenewMs) copy.master = null;
        for (let attempt = 0; attempt < 2; attempt++) {
            if (!copy.master) await (copy.opening ??= openCopy(streamInfo, copy, realFetch).finally(() => { copy.opening = null; }));
            const url = sameQualityUrl(copy.master, quality);
            if (!url) {
                copy.state = 'no such quality';
                return null;
            }
            const answer = await realFetch(url);
            if (answer.status === 200) {
                const m3u8 = await answer.text();
                copy.state = m3u8.includes('#EXTINF') && !backupPlaylistHasAds(m3u8) ? 'clean' : 'ads';
                if (copy.state !== 'clean') return null;
                noteLiveClock(streamInfo, m3u8);
                return m3u8;
            }
            copy.master = null;// копия с прошлой паузы устарела, открываем заново
        }
        throw new Error('список кусочков не открылся');
    } catch (err) {
        copy.state = 'failed';
        copy.failedAt = Date.now();
        console.log('[AD DEBUG] Full-quality copy (' + copy.name + ') failed: ' + (err && err.message));
    }
    return null;
}

// Тот же вариант качества в списке другой копии: тот же кодек, размер и частота кадров. Нет такого — null.
function sameQualityUrl(master, quality) {
    const lines = (master || '').split(/\r?\n/);
    let found = null;
    for (let i = 0; i < lines.length - 1; i++) {
        if (!lines[i].startsWith('#EXT-X-STREAM-INF')) continue;
        const has = parseAttributes(lines[i]);
        if (has['RESOLUTION'] !== quality.Resolution || Math.round(has['FRAME-RATE']) !== Math.round(quality.FrameRate) || videoCodecFamily(has['CODECS']) !== videoCodecFamily(quality.Codecs)) continue;
        if (has['CODECS'] === quality.Codecs) return lines[i + 1].trim();
        found = found || lines[i + 1].trim();
    }
    return found;
}

// Ищет чистую копию. Сначала та, что уже играет: пока в ней чисто, остальные не трогаем. Иначе спрашиваем все сразу
// и берём первую чистую. within(ms) ждёт не дольше ms и возвращает { copy, m3u8 } или null; over — ответили все, чистых нет.
function searchFullQuality(streamInfo, quality, realFetch) {
    const search = { found: null, over: false };
    const firstClean = (copies) => new Promise((resolve) => {
        let left = copies.length;
        if (left === 0) resolve();
        for (const copy of copies) {
            readCopy(streamInfo, copy, quality, realFetch).then((m3u8) => {
                if (m3u8 && !search.found) search.found = { copy, m3u8 };
                if (search.found || --left === 0) resolve();
            });
        }
    });
    const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const playing = streamInfo.PlayingCopy;
    const done = Promise.race([firstClean(playing ? [playing] : []), pause(FullQualityWaitMs)])
        .then(() => search.found || firstClean(fullQualityCopies(streamInfo).filter((copy) => copy !== playing)))
        .then(() => { search.over = !search.found; });
    search.within = (ms) => Promise.race([done, pause(ms)]).then(() => search.found);
    return search;
}

// Конец паузы: чистые копии пригодятся в следующую, остальные откроем заново.
function forgetCopies(streamInfo) {
    streamInfo.PlayingCopy = null;
    for (const copy of Object.values(streamInfo.FullQualityCopies)) {
        if (copy.state !== 'clean') copy.master = null;
        copy.state = '';
    }
}

// Реклама только объявлена, её кусочков в списке ещё нет: они придут через 2–6 секунд. Всё после объявления относится к ней,
// в том числе ссылка на первый кусочек, который плеер скачал бы заранее.
function withoutComingAd(m3u8) {
    const lines = m3u8.split('\n');
    const last = lines.findLastIndex((line) => line.startsWith('#EXTINF'));
    const announced = lines.findIndex((line, i) => i > last && line.includes('stitched-ad'));
    if (announced > 0) return lines.slice(0, announced).join('\n') + '\n';
    return lines.filter((line) => !/^#EXT-X-(TWITCH-PREFETCH|PRELOAD-HINT)/.test(line)).join('\n');
}

// Кусочки, которые плеер уже скачал заранее: Twitch предлагает их в конце списка, пока они ещё не готовы (TWITCH-PREFETCH).
function takenAhead(m3u8, newest) {
    const urls = Array.from(m3u8.matchAll(/^#EXT-X-TWITCH-PREFETCH:(\S+)/gm), (found) => found[1]);
    const taken = urls.slice(0, urls.findLastIndex((url) => AskedPieces.has(url)) + 1);
    const tags = newest.tags.filter((tag) => tag.startsWith('#EXTINF:'));
    return taken.map((url, i) => ({ ...newest, number: newest.number + 1 + i, live: newest.live + 1 + i, tags, url }));
}

// ───────────── Точный стык ─────────────
// Кусочки эфира Twitch нумерует одинаково во всех копиях: TWITCH-LIVE-SEQUENCE — номер ближайшего из них. Один номер — один и
// тот же файл. Плеер же считает по MEDIA-SEQUENCE, а он в каждой копии свой.
// vaft сравнивает копии по времени кусочков, а оно после рекламы сбито, и плеер один кусочек получал дважды. Картинка
// отставала от звука, и vaft после каждой паузы перезапускал плеер. По номерам стык точный, перезапуск не нужен.

// Кусочки списка по порядку: number — номер для плеера, live — номер в эфире (NaN у рекламы и там, где Twitch его не назвал).
function readPieces(m3u8) {
    const pieces = [];
    let number = parseInt((m3u8.match(/#EXT-X-MEDIA-SEQUENCE:(\d+)/) || [])[1]);
    let live = NaN;
    let named = false;// номер назван, но кусочка эфира после него ещё не было
    let map = '';
    let tags = [];
    for (const raw of m3u8.split('\n')) {
        const line = raw.trim();
        if (line.startsWith('#EXT-X-TWITCH-LIVE-SEQUENCE:')) {
            live = parseInt(line.substring(28));
            named = true;
        } else if (line.startsWith('#EXT-X-MAP:')) {
            map = line;
        } else if (line.startsWith('#EXTINF:') || line.startsWith('#EXT-X-PROGRAM-DATE-TIME:')) {
            tags.push(line);
        } else if (line && !line.startsWith('#')) {
            const title = tags.find((tag) => tag.startsWith('#EXTINF:')) || '';
            const isLive = title.includes(',live');
            if (!isLive && !named) live = NaN;// у рекламы свой счёт, поэтому после неё старое число не годится
            pieces.push({ number: number++, live: isLive ? live++ : NaN, isLive, duration: parseFloat(title.substring(8)) || 0, map, tags, url: line });
            if (isLive) named = false;
            tags = [];
        }
    }
    return pieces;
}

// На сколько счёт плеера впереди счёта эфира у самых новых кусочков.
function aheadOfLive(m3u8) {
    const newest = readPieces(m3u8).findLast((piece) => piece.isLive);
    return newest ? newest.number - newest.live : NaN;
}

// Плеер попросил рекламный кусочек и получил вместо него пустышку. В картинке осталась дыра, и после паузы его нужно перезапустить.
function noteBlankPiece() {
    for (const name in StreamInfos) {
        if (StreamInfos[name].IsShowingAd) StreamInfos[name].CleanBreak = false;
    }
}

// ───────────── Запись эфира вместо рекламы ─────────────
// Чистой копии нет ни одной, но канал записывает эфир. Кусочек записи — это несколько кусочков эфира подряд, с теми же
// метками времени, только появляется он целиком, раз в 10 секунд. Плеер продолжает записью с того места, где эфир прервала
// реклама, а после рекламы так же без шва возвращается в эфир. Пока ждём первый кусочек, картинка может один раз отступить
// на несколько секунд назад (keepRecordingMoving).
// Не получилось сопоставить запись с эфиром — работает способ vaft: перезапуск плеера в начале и в конце.

// Реклама только объявлена. Запись включим, когда она начнётся: до этого плеер ещё получает эфир.
function recordingIsReady(streamInfo) {
    const recording = streamInfo.LiveRecording;
    return RecordingBeforeLowQuality && LiveRecordingBackup && !streamInfo.LowQualityShown && !!recording && (!recording.done || !!recording.master) &&
        streamInfo.LiveRecordingFailedBreak !== streamInfo.AdBreakStartedAt;
}

// Запись измеряется секундами от начала трансляции, эфир — номерами. Здесь отмечаем, на какой секунде начинается каждый
// кусочек эфира. Пока в сеансе не было рекламы, заголовок списка говорит это точно; после неё он врёт на доли секунды,
// поэтому дальше прибавляем длины самих кусочков. Чистые копии эфира тоже годятся: номера в них те же.
function noteLiveClock(streamInfo, m3u8) {
    const pieces = readPieces(m3u8);
    const live = pieces.filter((piece) => piece.isLive && !isNaN(piece.live));
    if (live.length === 0) return;
    const newest = live[live.length - 1].live;
    if (!(newest <= streamInfo.LiveEdge?.live)) {
        streamInfo.LiveEdge = { live: newest, at: Date.now() };
    }
    const exact = pieces[0] === live[0] && live[0].number === live[0].live;
    let clock = streamInfo.LiveClock;
    if (exact || !clock) {
        let start = parseFloat((m3u8.match(/#EXT-X-TWITCH-ELAPSED-SECS:([\d.]+)/) || [])[1]);
        if (!(start > 0)) return;
        for (const piece of pieces.slice(0, pieces.indexOf(live[0]))) start += piece.duration;
        clock = streamInfo.LiveClock = { exact, starts: new Map([[live[0].live, start]]), last: { live: live[0].live, start, duration: live[0].duration } };
    }
    for (const piece of live) {
        const { live: known, start, duration } = clock.last;
        if (piece.live <= known) continue;
        clock.last = { live: piece.live, start: start + (piece.live - known) * duration, duration: piece.duration };
        clock.starts.set(piece.live, clock.last.start);
        if (clock.starts.size > 100) clock.starts.delete(clock.starts.keys().next().value);
    }
}

// Номер кусочка эфира, который начинается на этой секунде трансляции. Не на границе кусочка — NaN.
function liveNumberAt(streamInfo, seconds) {
    const clock = streamInfo.LiveClock;
    if (!clock) return NaN;
    let number = NaN, start = Infinity;
    for (const [known, at] of clock.starts) {
        if (Math.abs(at - seconds) < Math.abs(start - seconds)) {
            number = known;
            start = at;
        }
    }
    const length = clock.last.duration;
    const away = Math.round((seconds - start) / length);// раньше или позже всех известных: считаем по длине кусочка
    return Math.abs(start + away * length - seconds) < (clock.exact ? 0.1 : length * 0.4) ? number + away : NaN;
}

// С какого кусочка записи продолжить эфир из этого списка и когда он будет у плеера. Это кусочек, в который попадает конец
// эфира. Его начало плеер уже видел, но метки времени те же: он кладёт повтор на то же место, и на экране этого не видно.
function planRecording(streamInfo, m3u8, segments) {
    const pieces = readPieces(m3u8);
    if (pieces.length > 0 && pieces[pieces.length - 1].isLive) pieces.push(...takenAhead(m3u8, pieces[pieces.length - 1]));
    const last = pieces.findLastIndex((piece) => !isNaN(piece.live));
    if (last < 0) return null;
    const next = pieces[last].live + 1;
    const newest = segments[segments.length - 1];
    let join = segments.length;// этого кусочка в записи ещё нет
    let border = liveNumberAt(streamInfo, newest.elapsed + newest.duration);
    const length = border - liveNumberAt(streamInfo, newest.elapsed);
    if (!(length > 0)) return null;
    while (border > next && join > 0) border = liveNumberAt(streamInfo, segments[--join].elapsed);
    if (!(border <= next)) return null;
    for (; border + length <= next; border += length) join++;
    const step = pieces[last].duration * 1000;
    const start = border + length * Math.max(segments.length - join, 0);// начало первого кусочка, которого в записи ещё нет
    const { live, at } = streamInfo.LiveEdge;
    return {
        lead: pieces.slice(pieces.slice(0, last + 1).findLastIndex((piece) => !piece.isLive) + 1, last + 1),
        next: pieces[last].number + 1,
        join,
        due: {
            at: join < segments.length ? Date.now() + RecordingDelayMs : 0,
            // Кусочек записи появляется, когда в эфире выходит последний из его кусочков
            next: at + (start + length - 1 - live) * step + RecordingDelayMs,
            every: length * step,
            overlap: (next - start) * step
        }
    };
}

// В записи появился новый кусочек (или плеер начинает её с нуля). left — сколько ещё ждать до того, с которого она продолжит эфир.
function recordingDueAfter(due, left) {
    const at = Date.now() + RecordingDelayMs;
    return left > 0 ? { ...due, next: at + left * due.every } : { at, next: at + due.every, every: due.every, overlap: -due.every };
}

// Реклама объявлена, чистых копий нет: предупреждаем страницу, когда ждать запись (см. keepRecordingMoving).
async function expectRecording(streamInfo, url, m3u8, realFetch) {
    const master = await findLiveRecording(streamInfo, realFetch);
    const list = master && getStreamUrlForResolution(master, streamInfo.Urls[url], true);
    const read = list ? await readLiveRecording(streamInfo, list, realFetch) : null;
    const parsed = read && read.text ? parseLiveRecording(read.text, list) : null;
    const plan = parsed && planRecording(streamInfo, m3u8, parsed.segments);
    if (plan && !streamInfo.PlayingCopy && !streamInfo.ActiveLiveRecording) {
        keepWatchedQuality(streamInfo, RecordingHoldMs, true);
        postMessage({ key: 'RecordingDue', value: plan.due });
    }
}

// Список для плеера: последние кусочки эфира, за ними запись. Плеер начинает с нуля — только запись, с самых новых кусочков.
function recordingList(streamInfo, parsed, active) {
    const segments = parsed.segments;
    if (active.join === null) {
        active.join = Math.max(segments.length - LiveRecordingStartSegments, 0);
        active.lead = [];
    }
    if (active.base === null) {
        active.base = active.next - active.join;
    }
    const first = Math.max(active.join, segments.length - LiveRecordingWindowSegments);
    const lead = first === active.join ? active.lead : [];
    const items = lead.map((piece) => ({ map: piece.map, lines: [...piece.tags, piece.url] }));
    for (const segment of segments.slice(first)) {
        const map = segment.map ? segment.map.replace(/URI="([^"]*)"/, (match, uri) => 'URI="' + new URL(uri, parsed.playlistUrl).href + '"') : '';
        items.push({ map, lines: [...segment.tags, new URL(segment.uri, parsed.playlistUrl).href] });
    }
    active.items = items;
    active.firstNumber = active.base + first - lead.length;
    active.lastNumber = active.firstNumber + items.length - 1;
    active.lastEnd = segments[segments.length - 1].end;
    active.parsed = parsed;
    return ['#EXTM3U', '#EXT-X-VERSION:' + parsed.version, '#EXT-X-TARGETDURATION:' + parsed.targetDuration,
        '#EXT-X-MEDIA-SEQUENCE:' + active.firstNumber, ...pieceLines(items)].join('\n') + '\n';
}

function pieceLines(items) {
    let map = '';
    return items.flatMap((item) => {
        const lines = item.map && item.map !== map ? [item.map, ...item.lines] : item.lines;
        map = item.map || map;
        return lines;
    });
}

// Номер кусочка эфира, который идёт сразу за показанной записью.
function liveAfterRecording(streamInfo, active) {
    const segments = active.parsed ? active.parsed.segments : [];
    if (segments.length <= active.join) return active.lead.length > 0 ? active.lead[active.lead.length - 1].live + 1 : NaN;
    const last = segments[segments.length - 1];
    return liveNumberAt(streamInfo, last.elapsed + last.duration);
}

// Реклама в эфире кончилась, а запись ещё не дошла до места, где он продолжается. Это не дольше одного кусочка записи.
function recordingFallsShort(streamInfo, m3u8) {
    const active = streamInfo.ActiveLiveRecording;
    if (!active) return false;
    const pieces = readPieces(m3u8);
    const resumed = pieces.slice(pieces.findLastIndex((piece) => !piece.isLive) + 1)[0];
    if (!resumed || !(liveAfterRecording(streamInfo, active) < resumed.live)) return false;
    active.shortSince ??= Date.now();
    return Date.now() - active.shortSince < RecordingShortMs;
}

// Конец записи: дальше плеер получает эфир с кусочка, который идёт за ней. Возвращает его список или null, если стык не точный.
function joinLive(streamInfo, m3u8) {
    const active = streamInfo.ActiveLiveRecording;
    const pieces = readPieces(m3u8);
    const newest = pieces.findLast((piece) => piece.isLive);
    const next = liveAfterRecording(streamInfo, active);
    const resumed = pieces.slice(pieces.findLastIndex((piece) => !piece.isLive) + 1)[0];
    if (streamInfo.IsUsingModifiedM3U8 || !newest || !resumed || !(next >= resumed.live && next <= newest.live + 1)) return null;
    const offset = active.lastNumber + 1 - (next + newest.number - newest.live);
    streamInfo.ReturnSequenceOffset += offset;
    streamInfo.RecordingTail = { items: active.items, firstNumber: active.firstNumber, nextNumber: active.lastNumber + 1 };
    streamInfo.ActiveLiveRecording = null;
    streamInfo.LastServedBackupM3U8 = null;
    console.log('[AD DEBUG] Ad break over after ' + Math.round((Date.now() - active.startedAt) / 1000) + 's on the live recording — the player goes on with live piece ' + next + ', the newest one is ' + newest.live);
    return shiftMediaSequence(m3u8, offset);
}

// Плеер отстаёт и доигрывает запись: пока нужный ему кусочек эфира есть в списке, перед ним стоят последние кусочки записи.
function withRecordingTail(streamInfo, m3u8) {
    const tail = streamInfo.RecordingTail;
    if (!tail) return m3u8;
    const pieces = readPieces(m3u8);
    const from = pieces.findIndex((piece) => piece.number === tail.nextNumber);
    if (from < 0 && pieces.length > 0 && pieces[pieces.length - 1].number + 1 !== tail.nextNumber) {
        streamInfo.RecordingTail = null;
        return m3u8;
    }
    const lines = m3u8.split('\n');
    const isPiece = (line) => line && !line.startsWith('#');
    const header = lines.slice(0, lines.findIndex((line) => line.startsWith('#EXTINF:') || line.startsWith('#EXT-X-PROGRAM-DATE-TIME:')))
        .filter((line) => !/^#EXT-X-(MAP|MEDIA-SEQUENCE|TWITCH-LIVE-SEQUENCE|DISCONTINUITY)/.test(line) && !line.includes('stitched-ad'))
        .map((line) => (line.startsWith('#EXT-X-TARGETDURATION:') ? '#EXT-X-TARGETDURATION:' + Math.max(10, parseInt(line.substring(22)) || 0) : line));
    const live = from < 0 ? [] : pieces.slice(from).map((piece) => ({ map: piece.map, lines: [...piece.tags, piece.url] }));
    return [...header, '#EXT-X-MEDIA-SEQUENCE:' + tail.firstNumber, ...pieceLines([...tail.items, ...live]), ...lines.slice(lines.findLastIndex(isPiece) + 1)].join('\n');
}

// ───────────── Качество выбирает плеер ─────────────
// В режиме «Авто» плеер сам опускает качество в двух случаях, когда интернет ни при чём. После перезапуска он начинает с 360p.
// А пока он ждёт первый кусочек записи, запас видео кончается, и он решает, что связь слабая. На это время отдаём ему то
// качество, которое зритель смотрел до рекламы: после перезапуска — пока плеер не дойдёт до него сам, в записи (steady) — весь срок.
function keepWatchedQuality(streamInfo, ms, steady) {
    const quality = streamInfo.WatchedQuality;
    streamInfo.QualityHold = quality ? { quality, until: Date.now() + ms, steady: !!steady } : null;
}

function heldQualityUrl(url) {
    const streamInfo = StreamInfosByUrl[url];
    const hold = streamInfo && streamInfo.QualityHold;
    const asked = hold && streamInfo.Urls[url];
    if (!asked) return url;
    const size = (quality) => quality.Resolution.split('x').reduce((a, b) => a * b, 1);
    const better = (a, b) => size(a) - size(b) || a.FrameRate - b.FrameRate;
    let best = asked;
    if (Date.now() < hold.until) {
        for (const quality of streamInfo.ResolutionList) {
            if (videoCodecFamily(quality.Codecs) === videoCodecFamily(asked.Codecs) && better(quality, hold.quality) <= 0 && better(quality, best) > 0) best = quality;
        }
    }
    if (best === asked) {
        if (!hold.steady || Date.now() >= hold.until) streamInfo.QualityHold = null;// плеер сам дошёл до нужного качества или время вышло
        return url;
    }
    return best.Url;
}

// ───────────── На странице ─────────────
// Кусочки записи приходят раз в 10 секунд, поэтому смотреть её можно только с отставанием. Когда полученный эфир кончается,
// один раз отступаем назад ровно на столько, чтобы каждый следующий кусочек успевал прийти. Последние полминуты плеер держит
// в памяти, так что это мгновенно: повтор вместо замершей картинки. После рекламы плеер догоняет эфир сам, чуть ускоряясь.
// recordingDue: at — когда у плеера будет кусочек, который он сейчас скачивает; next — когда следующий, дальше раз в every;
// overlap — сколько в следующем уже виденного, а если меньше нуля — сколько нового в том, что скачивается. null — запись не идёт.
let recordingDue = null;
let steppedBack = { end: NaN, times: 0 };// сколько раз отступали, пока ничего нового не пришло

function keepRecordingMoving() {
    const video = recordingDue && getPlayerVideoElement();
    if (!video || video.seeking || playerBufferState.userPauseIntent || video.buffered.length === 0) return;
    const at = video.currentTime;
    const from = video.buffered.start(video.buffered.length - 1), end = video.buffered.end(video.buffered.length - 1);
    if (at < from || end - at > 0.7) return;
    if (!(Math.abs(end - steppedBack.end) < 0.5)) steppedBack = { end, times: 0 };
    const now = Date.now();
    const { at: soon, next, every, overlap } = recordingDue;
    if (now - next > 3 * every) return;// новостей о записи давно нет: зритель ушёл с эфира на другое видео
    const late = (now - next) % every;
    let wait = Math.max(overlap, 0) + (now < next ? next - now : late < 4000 ? 1000 : every - late);
    if (now < soon) wait = Math.max(soon, next + Math.min(overlap, 0)) - now;
    const back = Math.min(wait / 1000 + 1 - (end - at), at - from - 0.5);
    if (back > 1 && steppedBack.times < 2) {
        steppedBack.times++;
        video.currentTime = at - back;
        console.log('[AD DEBUG] Live recording: stepped ' + back.toFixed(1) + 's back in the buffer instead of a stop');
    }
}
