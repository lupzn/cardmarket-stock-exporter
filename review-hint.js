(function () {
  const KEY = 'reviewAsk';
  const ASK_AT = 3;
  const FIREFOX = chrome.runtime.getURL('').startsWith('moz-extension:');
  const REVIEW_URL = FIREFOX
    ? 'https://addons.mozilla.org/firefox/addon/cardmarket-stock-exporter/reviews/'
    : 'https://chromewebstore.google.com/detail/fdhioinnlcopijnekmkpfkopeplpgdkj/reviews';

  const support = document.querySelector('.support');
  if (!support) return;
  const rate = support.querySelector('a.rate');
  if (rate) rate.href = REVIEW_URL;

  const css = document.createElement('style');
  css.textContent = `
.review-hint { display:none; margin-top:12px; padding:10px 12px; background:var(--panel); border:1px solid var(--line); border-radius:8px; font-size:11px; color:var(--fg-dim); line-height:1.5; }
.review-hint.show { display:block; }
.review-hint .acts { display:flex; align-items:center; gap:14px; margin-top:6px; }
.review-hint a { color:var(--accent-hi); font-weight:600; text-decoration:none; }
.review-hint a:hover { text-decoration:underline; }
.review-hint button { width:auto; margin:0; padding:4px 0; background:transparent; color:var(--fg-dim); border:0; font-size:11px; font-weight:400; cursor:pointer; }
.review-hint button:hover:not(:disabled) { background:transparent; color:var(--fg); text-decoration:underline; }
`;
  document.head.appendChild(css);

  function node(tag, cls, key) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (key) n.setAttribute('data-i18n', key);
    return n;
  }

  const box = node('div', 'review-hint');
  box.setAttribute('role', 'note');
  const link = node('a', '', 'review_link');
  link.href = REVIEW_URL;
  link.target = '_blank';
  link.rel = 'noopener';
  const never = node('button', '', 'review_never');
  never.type = 'button';
  const acts = node('div', 'acts');
  acts.append(link, never);
  box.append(node('div', '', FIREFOX ? 'review_text_firefox' : 'review_text_chrome'), acts);
  support.before(box);

  const hide = () => box.classList.remove('show');
  link.addEventListener('click', hide);
  never.addEventListener('click', hide);

  async function afterExport(complete) {
    hide();
    if (!complete) return false;
    try {
      const count = Number((await chrome.storage.local.get(KEY))[KEY]) || 0;
      if (count >= ASK_AT) return false;
      await chrome.storage.local.set({ [KEY]: count + 1 });
      if (count + 1 < ASK_AT) return false;
    } catch { return false; }
    box.classList.add('show');
    return true;
  }

  window.ReviewHint = { afterExport };
})();
