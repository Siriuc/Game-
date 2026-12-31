// Модуль «Telegram Web». Рекламу прячет telegram.css, здесь — выключатель и счётчик.
CB.whenOn('telegram', () => {
  const ADS = '.bubble.is-sponsored, .pinned-sponsored, [data-sponsored="true"], .SponsoredMessage, .search-sponsored-badge, [data-feed-ad-id], .dJU9jcVO';
  const counted = new WeakSet();
  setInterval(() => {
    for (const ad of document.querySelectorAll(ADS)) {
      if (counted.has(ad)) continue;
      counted.add(ad);
      CB.count('telegram');
    }
  }, 2000);
});
