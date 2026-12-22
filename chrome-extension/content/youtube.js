// Модуль «YouTube»: нажимает «Пропустить», проматывает видеорекламу до конца и закрывает рекламные окна.
CB.markOn('youtube');
CB.whenOn('youtube', () => {
  const SKIP = [
    '.ytp-ad-skip-button', '.ytp-ad-skip-button-modern', '.ytp-skip-ad-button',
    '.ytp-ad-skip-button-slot button', 'button[id^="skip-button"]', '.ytp-ad-overlay-close-button'
  ].join(',');

  function handleAd() {
    const player = document.querySelector('#movie_player, .html5-video-player');
    document.querySelectorAll(SKIP).forEach((b) => b.click());
    if (!player || !player.classList.contains('ad-showing')) return;
    const v = player.querySelector('video');
    if (!v) return;
    if (!v.dataset.cbCounted) { v.dataset.cbCounted = '1'; v.dataset.cbWasMuted = v.muted ? '1' : ''; CB.count('youtube'); }
    v.muted = true;
    try { v.playbackRate = 16; } catch (e) {}
    if (isFinite(v.duration) && v.duration > 0 && v.currentTime < v.duration - 0.1) {
      v.currentTime = v.duration - 0.05;
    }
    if (v.paused) v.play().catch(() => {});
  }

  // Закрывает окно «Блокировщики рекламы запрещены», если оно появилось, и продолжает видео.
  function handleEnforcement() {
    const dlg = document.querySelector('ytd-enforcement-message-view-model');
    if (!dlg) return;
    const popup = dlg.closest('tp-yt-paper-dialog');
    (popup || dlg).remove();
    document.querySelectorAll('tp-yt-iron-overlay-backdrop').forEach((b) => b.remove());
    const v = document.querySelector('#movie_player video');
    if (v && v.paused) v.play().catch(() => {});
  }

  function restoreMute() {
    const player = document.querySelector('#movie_player');
    const v = player && player.querySelector('video');
    if (player && v && !player.classList.contains('ad-showing') && v.dataset.cbCounted) {
      v.muted = v.dataset.cbWasMuted === '1';
      delete v.dataset.cbCounted;
      delete v.dataset.cbWasMuted;
      v.playbackRate = 1;
    }
  }

  function tick() { handleAd(); handleEnforcement(); restoreMute(); }
  // Проверка 4 раза в секунду: этого хватает и почти не нагружает страницу.
  setInterval(tick, 250);
});
