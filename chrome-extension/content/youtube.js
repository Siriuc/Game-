// Модуль «YouTube»: убирает окно «Блокировщики рекламы запрещены» и считает видео без рекламы.
// Реклама — в lists/scripts/youtube.js и youtube-main.js.
CB.whenOn('youtube', () => {
  const adPlayers = document.getElementsByClassName('ad-showing');
  const warnings = document.getElementsByTagName('ytd-enforcement-message-view-model');

  setInterval(() => {
    if (!warnings.length) return;
    (warnings[0].closest('tp-yt-paper-dialog') || warnings[0]).remove();
    document.querySelectorAll('tp-yt-iron-overlay-backdrop').forEach((el) => el.remove());
    const main = document.querySelector('#movie_player video');
    if (main && main.paused) main.play().catch(() => {});
  }, 300);

  // Счётчик видео, которые начались без рекламы.
  const counted = new Set();
  document.addEventListener('playing', ({ target }) => {
    if (adPlayers.length || !target.closest('#movie_player, #shorts-player')) return;
    const id = new URLSearchParams(location.search).get('v') || location.pathname;
    if (counted.has(id)) return;
    counted.add(id);
    CB.count('youtube');
  }, true);
});
