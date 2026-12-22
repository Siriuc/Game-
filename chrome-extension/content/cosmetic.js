// Модуль «Реклама»: включает CSS-скрытие и убирает пустые места после рекламных блоков.
CB.markOn('ads');
CB.whenOn('ads', () => {
  const hidden = new WeakSet();
  const SEL = 'ins.adsbygoogle, [id^="div-gpt-ad"], [id^="yandex_rtb"], [id^="adfox_"], iframe[src*="doubleclick.net"]';
  function sweep() {
    document.querySelectorAll(SEL).forEach((el) => {
      if (hidden.has(el)) return;
      hidden.add(el);
      CB.count('ads');
    });
  }
  const start = () => {
    sweep();
    let t = 0;
    new MutationObserver(() => { if (!t) t = setTimeout(() => { t = 0; sweep(); }, 500); }).observe(document.body || document.documentElement, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
});
