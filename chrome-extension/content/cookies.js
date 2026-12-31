// Модуль «Cookie»: отказывается от cookie в окнах согласия. Согласие не даёт никогда:
//   — есть кнопка «Отклонить» или «Только необходимые» — нажимает её;
//   — такой кнопки нет, а окно известно из списка — просто прячет окно.
// Отказ касается рекламных и следящих cookie: вход на сайты и корзины продолжают работать.
(() => {
  // Во вложенных фреймах окна согласия бывают, но узнаются по адресу. Остальные фреймы не трогаем.
  if (window !== window.top && !/consent|cookie|cmp|gdpr|privacy|trustarc|message_id/i.test(location.href)) return;

  // Кнопки отказа в распространённых системах согласия.
  const KNOWN = [
    '#onetrust-reject-all-handler', '.ot-pc-refuse-all-handler',
    '#CybotCookiebotDialogBodyButtonDecline', '#CybotCookiebotDialogBodyLevelButtonLevelOptinDeclineAll',
    '#didomi-notice-disagree-button', '.didomi-continue-without-agreeing',
    '#truste-consent-required', '.cky-btn-reject', '.cmplz-deny', '.osano-cm-denyAll', '.cm-btn-decline',
    '.iubenda-cs-reject-btn', '#cookiescript_reject', '.cc-deny', '.fc-cta-do-not-consent',
    '#tarteaucitronAllDenied2', '.moove-gdpr-infobar-reject-btn', '#CookieBoxSaveButton + #CookieBoxRefuse',
    '[data-testid="uc-deny-all-button"]', '#shopify-pc__banner__btn-decline', '[data-cookiefirst-action="reject"]',
    '.sp_choice_type_REJECT_ALL', '.sp_choice_type_13', '#cmpwelcomebtnno a', '.cmpboxbtnno',
    'form[action*="consent.google"] button[jsname="tWT92d"]', 'form[action*="consent.youtube"] button[jsname="tWT92d"]'
  ];
  // Ищем по одному: простой селектор Chrome находит сразу, а ради длинного списка через запятую проверяет каждый элемент страницы.
  const findAll = (root, selectors) => selectors.flatMap((s) => [...root.querySelectorAll(s)]);

  const TEXTS = new RegExp('^(?:' + [
    'отклонить(?: вс[её]| необязательные| дополнительные)?', 'отказаться(?: от всех)?', 'не принимать', 'запретить(?: все)?', 'не соглас(?:ен|на)',
    '(?:принять |использовать |разрешить )?только (?:необходимые|обязательные|основные|технические)',
    '(?:reject|decline|deny|refuse)(?: all| optional| non-essential| additional)?', 'i (?:do not accept|disagree|decline|refuse)', 'do not (?:accept|consent|allow)', "don't (?:accept|allow)", 'disagree',
    '(?:accept |allow |use |only allow |only accept )?(?:only )?(?:strictly )?(?:necessary|essential|required)', 'continue without accepting', 'no,? thanks',
    '(?:alle )?(?:cookies )?ablehnen', 'nur (?:notwendige|erforderliche|essenzielle)', '(?:tout )?refuser(?: tout)?', 'continuer sans accepter',
    'rechazar(?: todo| todas)?', 'rifiuta(?: tutto)?', 'continua senza accettare', 'odrzuć(?: wszystkie)?', '(?:alles )?weigeren', 'recusar(?: todos)?', 'rejeitar(?: todos)?',
    'відхилити(?: все| всі)?', 'адхіліць(?: усе)?', '(?:tümünü )?reddet', 'odmítnout(?: vše)?'
  ].join('|') + ')(?: (?:файлы )?(?:cookies?|куки))?(?: (?:only|akzeptieren|zulassen))?(?: (?:and|&|и) (?:close|continue|закрыть|продолжить))?[.!]?$', 'i');
  const ABOUT_COOKIES = /cookie|куки(?![а-яё])|куков|gdpr|\bconsent\b/i;
  // Ссылки берём только те, что работают как кнопки: переход на другую страницу — не отказ.
  const BUTTONS = 'button, [role="button"], input[type="button"], input[type="submit"], a:not([href]), a[href^="#"], a[href^="javascript:"]';
  const BOXES = ['cookie', 'consent', 'gdpr', 'cmp'].map((w) => `[id*="${w}" i],[class*="${w}" i],[aria-label*="${w}" i]`).join(',') + ',[role="dialog"],[aria-modal="true"]';

  const pressed = new WeakSet();
  const firstSeen = new WeakMap(); // окно из списка → когда появилось
  let stop = false;

  function visible(el) {
    const { width, height } = el.getBoundingClientRect();
    return width > 1 && height > 1 && el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
  }

  function rejectButton(box) {
    const known = findAll(box, KNOWN).find(visible);
    if (known) return known;
    return [...box.querySelectorAll(BUTTONS)].find((b) => {
      const text = (b.innerText || b.value || b.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ');
      return text.length > 1 && text.length < 60 && TEXTS.test(text) && visible(b);
    });
  }

  async function press(button) {
    if (pressed.has(button)) return;
    pressed.add(button);
    // Некоторые сайты после отказа перезагружаются и спрашивают снова: фоновая часть не даст ходить по кругу.
    if (!(await CB.ask('mayRefuse'))) { stop = true; return; }
    button.click();
    CB.count('cookies');
  }

  // Содержимое части окон лежит в shadow DOM. Такие окна — это отдельные элементы прямо внутри body.
  function places() {
    const roots = [document];
    for (const el of document.body ? document.body.children : []) {
      if (el.localName.includes('-') || /usercentrics|cookie|consent|cmp/i.test(el.id)) {
        const root = chrome.dom.openOrClosedShadowRoot(el);
        if (root) roots.push(root);
      }
    }
    return roots;
  }

  // Окно согласия висит поверх страницы. Смотрим, что лежит сверху в нескольких точках экрана.
  function overlays() {
    const found = new Set();
    for (const [x, y] of [[0.5, 0.95], [0.1, 0.92], [0.9, 0.92], [0.5, 0.5], [0.5, 0.05]]) {
      let el = document.elementFromPoint(innerWidth * x, innerHeight * y);
      for (; el && el !== document.body; el = el.parentElement) {
        if (getComputedStyle(el).position === 'fixed') { found.add(el); break; }
      }
    }
    return found;
  }

  function attempt() {
    const roots = places();
    for (const root of roots) {
      const button = findAll(root, KNOWN).find((b) => !pressed.has(b) && visible(b));
      if (button) return press(button);
    }

    // Окна из списка.
    const refused = new Set();
    for (const selector of CB.notices) {
      for (const box of document.querySelectorAll(selector)) {
        if (box === document.body || box === document.documentElement || !visible(box)) continue;
        const button = rejectButton(box);
        if (button) { if (!pressed.has(button)) return press(button); continue; }
        if (!firstSeen.has(box)) firstSeen.set(box, performance.now()); // кнопки могут появиться чуть позже окна
        else if (performance.now() - firstSeen.get(box) > 800) refused.add(selector);
      }
    }
    if (refused.size) {
      CB.ask('hideNotices', { css: [...refused].map((s) => s + '{display:none!important}').join('\n') + '\n' + extraCss });
      for (const selector of refused) CB.notices.delete(selector);
      CB.count('cookies');
    }

    // Остальные: блок про cookie, в котором есть кнопка отказа.
    for (const root of roots) {
      const size = (box) => box.getElementsByTagName('*').length;
      const boxes = (root === document ? [...new Set([...root.querySelectorAll(BOXES), ...overlays()])] : [...root.children])
        .filter((box) => box !== document.body && box !== document.documentElement && size(box) < 1500)
        .sort((a, b) => size(a) - size(b)); // сначала самые маленькие: в большом блоке может оказаться чужая кнопка
      for (const box of boxes) {
        if (!visible(box) || !ABOUT_COOKIES.test(box.textContent)) continue;
        const button = rejectButton(box);
        if (button && !pressed.has(button)) return press(button);
      }
    }
  }

  // Более старый Chrome может не знать какой-то селектор: такие пропускаем, иначе поиск остановится на первом же.
  const probe = document.createDocumentFragment();
  const understands = (selector) => { try { probe.querySelector(selector); return true; } catch (e) { return false; } };

  let extraCss = '';
  CB.whenOn('cookies', async () => {
    if (window === window.top) {
      const answer = await CB.ask('cookieNotices');
      if (answer) { extraCss = answer.css; for (const selector of answer.notices) if (understands(selector)) CB.notices.add(selector); }
    }
    // Окна часто появляются с задержкой. Смотрим всё реже и через 15 секунд заканчиваем.
    for (const pause of [0, 300, 500, 800, 1000, 1500, 2000, 3000, 6000]) {
      await new Promise((resolve) => setTimeout(resolve, pause));
      if (stop) return;
      try { await attempt(); } catch (e) { /* страница меняется на ходу */ }
    }
  });
})();
