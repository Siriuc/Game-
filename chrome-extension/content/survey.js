// Собирает классы и id, которые встречаются на странице, и отправляет их фоновой части.
// Та прячет рекламные блоки и сообщает, какие блоки — окна про cookie (их разбирает cookies.js).
(() => {
  const seen = new Set();
  const added = new Set(); // новые куски страницы, которые ещё не смотрели
  let fresh = [];
  let timer = 0;
  let wait = 100;

  const note = (name) => { if (!seen.has(name)) { seen.add(name); fresh.push(name); } };
  function read(el) {
    const id = el.getAttribute('id');
    if (id) note('#' + id);
    for (const name of el.classList) note('.' + name);
  }

  async function survey() {
    timer = 0;
    for (const el of added) {
      if (added.has(el.parentNode)) continue; // попадёт вместе с родителем
      read(el);
      for (const child of el.querySelectorAll('[class],[id]')) read(child);
    }
    added.clear();
    if (!fresh.length) return;
    const names = fresh;
    fresh = [];
    wait = Math.min(wait * 1.5, 3000); // чем дольше открыта страница, тем реже смотрим
    const answer = await CB.ask('names', { names });
    if (!answer || !answer.goOn) { observer.disconnect(); return; }
    for (const selector of answer.notices) CB.notices.add(selector);
  }

  const observer = new MutationObserver((records) => {
    for (const { addedNodes } of records) for (const node of addedNodes) if (node.nodeType === 1) added.add(node);
    if (added.size && !timer) timer = setTimeout(survey, wait);
  });
  observer.observe(document, { childList: true, subtree: true });

  // Окошко расширения проверяет, работает ли оно на открытой странице.
  chrome.runtime.onMessage.addListener((message, sender, reply) => { if (message.type === 'ping') reply(true); });
})();
