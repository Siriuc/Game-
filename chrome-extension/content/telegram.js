// Модуль «Telegram Web»: прячет рекламные сообщения, которые Telegram вставляет в большие каналы.
CB.markOn('telegram');
CB.whenOn('telegram', () => {
  // Запасной способ: сообщение с подписью «реклама» / «sponsored» внизу пузыря.
  const LABEL = /^(реклама|рекламная запись|sponsored|ad|спонсорское сообщение)$/i;
  const seen = new WeakSet();
  function sweep() {
    document.querySelectorAll('.bubble, .Message').forEach((m) => {
      if (seen.has(m)) return;
      const label = m.querySelector('.sponsored-label, .message-sponsored-label, .title-sponsored, [class*="sponsored" i]');
      const tagged = m.matches('.is-sponsored, .sponsored, [class*="Sponsored"]');
      if (tagged || (label && LABEL.test(label.textContent.trim()))) {
        seen.add(m);
        m.style.setProperty('display', 'none', 'important');
        CB.count('telegram');
      }
    });
  }
  let t = 0;
  const start = () => new MutationObserver(() => { if (!t) t = setTimeout(() => { t = 0; sweep(); }, 400); })
    .observe(document.body, { childList: true, subtree: true });
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start, { once: true });
});
