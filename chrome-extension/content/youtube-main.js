// Модуль «YouTube», запасная часть. Саму рекламу вырезает lists/scripts/youtube.js ещё до показа.
// Если реклама всё-таки началась — выключаем ей звук и проматываем.
// Кнопку «Пропустить» не нажимаем: YouTube не принимает нажатия, сделанные программой.
// Работает внутри самой страницы: только там у плеера можно спросить длину видео.
(() => {
  const playersWithAd = document.getElementsByClassName('ad-showing');
  let ad = null;

  function contentLength(player) {
    try { return Number(player.getPlayerResponse().videoDetails.lengthSeconds) || 0; } catch (e) { return 0; }
  }

  function check() {
    const player = playersWithAd[0];
    const video = player && player.querySelector('video');
    if (video) {
      if (!ad) {
        ad = { video, muted: video.muted, speed: video.playbackRate };
        adEnd.observe(player, { attributeFilter: ['class'] });
      }
      video.muted = true;
      // Обычная реклама — отдельный ролик, его можно промотать в конец. Но YouTube умеет и вклеивать рекламу в само видео:
      // тогда в конце ролика кончается и видео. Поэтому прыгаем, только если ролик короче видео, а иначе ускоряем.
      if (video.duration < contentLength(player)) {
        if (video.currentTime < video.duration - 0.2) video.currentTime = video.duration;
      } else {
        video.playbackRate = 16;
      }
    } else if (ad) {
      ad.video.muted = ad.muted;
      ad.video.playbackRate = ad.speed;
      ad = null;
      adEnd.disconnect();
    }
  }

  const adEnd = new MutationObserver(check); // звук и скорость возвращаем в тот же миг, когда реклама кончилась
  setInterval(check, 300);
})();
