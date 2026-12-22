// Модуль «Cookie»: сам нажимает «Отклонить» / «Только необходимые» в окнах про cookie.
// Отказ касается только рекламных и следящих cookie: вход на сайты и корзины продолжают работать.
CB.whenOn('cookies', () => {
  // 1. Известные системы согласия: точная кнопка отказа.
  const KNOWN = [
    '#onetrust-reject-all-handler', '.ot-pc-refuse-all-handler',
    '#CybotCookiebotDialogBodyButtonDecline', '#CybotCookiebotDialogBodyLevelButtonLevelOptinDeclineAll',
    '#didomi-notice-disagree-button', '.didomi-continue-without-agreeing',
    '.qc-cmp2-summary-buttons button[mode="secondary"]',
    '#truste-consent-required', '.truste-button2',
    '.cky-btn-reject', '.cmplz-deny', '.osano-cm-denyAll', '.cm-btn-decline',
    '.iubenda-cs-reject-btn', '#cookiescript_reject', '.cc-deny', '.cc-dismiss-deny',
    '.fc-cta-do-not-consent', '#tarteaucitronAllDenied2', '.moove-gdpr-infobar-reject-btn',
    '[data-testid="uc-deny-all-button"]', 'button[data-cookiebanner="reject_button"]',
    '.sp_choice_type_REJECT_ALL', 'button[title="Reject All"]', 'button[title="Отклонить все"]',
    'form[action*="consent.google"] button[aria-label*="Reject" i]',
    'form[action*="consent.youtube"] button[aria-label*="Reject" i]',
    'button[aria-label="Отклонить все"]', 'button[aria-label="Reject all"]'
  ];

  // 2. Тексты кнопок отказа на разных языках.
  const REJECT = new RegExp('^\\s*(' + [
    'отклонить( все| всё)?', 'отказаться( от всех)?', 'не принимать', 'запретить( все)?', 'нет, спасибо',
    'только (необходимые|обязательные|основные|технические)( cookie| файлы cookie)?',
    'использовать только необходимые( cookie)?', 'принять только необходимые',
    'reject( all)?( cookies)?', 'decline( all)?( cookies)?', 'deny( all)?', 'refuse( all)?', 'disagree',
    '(use |allow |accept )?(only )?(strictly )?necessary( cookies)?( only)?', 'essential (cookies )?only',
    'continue without accepting', 'do not consent', "don't accept",
    'alle ablehnen', 'ablehnen', 'nur notwendige( cookies)?', 'tout refuser', 'refuser( tout)?', 'continuer sans accepter',
    'rechazar( todo| todas)?', 'rifiuta( tutto)?', 'odrzuć( wszystkie)?', 'відхилити( все)?', 'weiger(en)?', 'alles weigeren',
    'recusar( todos)?', 'reddet'
  ].join('|') + ')\\s*[.!]?\\s*$', 'i');

  // Слова, по которым понимаем, что блок — про cookie.
  const COOKIE_WORDS = /cookie|куки|кук|consent|gdpr|согласи|privacy|конфиденциальн|datenschutz/i;
  const CONTAINER = '[id*="cookie" i], [class*="cookie" i], [id*="consent" i], [class*="consent" i], ' +
    '[id*="gdpr" i], [class*="gdpr" i], [id*="cmp" i], [class*="cmp" i], [aria-label*="cookie" i], ' +
    '[role="dialog"], [aria-modal="true"]';

  const clicked = new WeakSet();
  let done = false;

  function visible(el) {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    const st = getComputedStyle(el);
    return st.visibility !== 'hidden' && st.display !== 'none' && st.opacity !== '0';
  }

  function press(el, how) {
    if (clicked.has(el)) return false;
    clicked.add(el);
    el.click();
    done = true;
    CB.count('cookies');
    console.debug('[Чистый браузер] отказ от cookie:', how, el);
    return true;
  }

  // Ищет и в обычной странице, и внутри shadow DOM (так устроены некоторые окна, например Usercentrics).
  function allRoots() {
    const roots = [document];
    document.querySelectorAll('*').forEach((el) => { if (el.shadowRoot) roots.push(el.shadowRoot); });
    return roots;
  }

  function tryKnown(roots) {
    for (const root of roots) {
      for (const sel of KNOWN) {
        const el = root.querySelector(sel);
        if (el && visible(el) && press(el, sel)) return true;
      }
    }
    return false;
  }

  function tryText(roots) {
    for (const root of roots) {
      const boxes = root.querySelectorAll(CONTAINER);
      for (const box of boxes) {
        if (!COOKIE_WORDS.test((box.id || '') + ' ' + (box.className || '') + ' ' + box.textContent.slice(0, 3000))) continue;
        const buttons = box.querySelectorAll('button, a[role="button"], [role="button"], input[type="button"], input[type="submit"], a');
        for (const b of buttons) {
          const text = (b.innerText || b.value || b.getAttribute('aria-label') || '').trim();
          if (text && text.length < 60 && REJECT.test(text) && visible(b) && press(b, 'текст «' + text + '»')) return true;
        }
      }
    }
    return false;
  }

  function attempt() {
    if (done) return;
    const roots = allRoots();
    tryKnown(roots) || tryText(roots);
  }

  // Окна про cookie часто появляются с задержкой — следим первые 20 секунд.
  attempt();
  let t = 0;
  const obs = new MutationObserver(() => { if (!t) t = setTimeout(() => { t = 0; attempt(); }, 300); });
  obs.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(() => obs.disconnect(), 20000);
});
