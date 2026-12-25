(function () {
  const INFO_URL_DE = 'https://lupzn.de/stock-exporter-pro';
  const INFO_URL_EN = 'https://lupzn.de/en/stock-exporter-pro';
  const HIDDEN_KEY = 'proHintHidden';
  const OLD_SNOOZE_KEY = 'proHintSnoozedUntil';

  const css = document.createElement('style');
  css.textContent = `
.pro-tease-row { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px; }
.pro-tease-btn { flex:1 1 auto; justify-content:center; white-space:nowrap; padding:6px 7px; }
.pro-tease-btn.on { border-color:var(--accent); color:var(--fg); }
.pro-tease-btn .pro-tag { font-size:9px; font-weight:800; letter-spacing:.05em; color:#141821; background:#ffc439; border-radius:3px; padding:1px 4px; margin-left:5px; }
.pro-tease-panel { display:none; position:relative; background:var(--panel); border:1px solid var(--line); border-radius:8px; padding:10px 40px 10px 12px; margin:0 0 12px; font-size:11px; color:var(--fg-dim); line-height:1.5; }
.pro-tease-panel.show { display:block; }
.pro-tease-panel p { margin:0 0 6px; }
.pro-tease-panel a, .pro-tease-line a { color:var(--accent-hi); font-weight:600; text-decoration:none; }
.pro-tease-panel a:hover, .pro-tease-line a:hover { text-decoration:underline; }
.pro-tease-line { display:none; align-items:flex-start; gap:10px; margin-top:12px; padding:8px 10px; background:var(--panel); border:1px solid var(--line); border-radius:8px; font-size:10.5px; color:var(--fg-dim); line-height:1.5; }
.pro-tease-line.show { display:flex; }
.pro-tease-line span { flex:1; }
.pro-tease-close { flex:0 0 auto; width:26px; height:26px; margin:-5px -5px -5px 0; padding:0; background:transparent; color:var(--fg-dim); border:0; font-size:16px; line-height:1; cursor:pointer; }
.pro-tease-close:hover:not(:disabled) { background:transparent; color:var(--fg); }
.pro-tease-panel .pro-tease-close { position:absolute; top:6px; right:6px; margin:0; }
`;
  document.head.appendChild(css);

  function node(tag, cls, key) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (key) n.setAttribute('data-i18n', key);
    return n;
  }

  function infoLink(key) {
    const a = node('a', '', key);
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  }

  function closeButton(key) {
    const b = node('button', 'pro-tease-close');
    b.type = 'button';
    b.textContent = '×';
    b.setAttribute('data-i18n-title', key);
    return b;
  }

  const topbar = document.querySelector('.topbar');
  const support = document.querySelector('.support');
  if (!topbar || !support) return;

  const FEATURES = [
    ['tease_btn', 'tease_panel_1'],
    ['tease_btn_value', 'tease_text_value'],
    ['tease_btn_sales', 'tease_text_sales'],
    ['tease_btn_price', 'tease_text_price'],
  ];

  const panel = node('div', 'pro-tease-panel');
  panel.id = 'proTeasePanel';
  const texts = FEATURES.map(([, key]) => node('p', '', key));
  panel.append(...texts, node('p', '', 'tease_panel_2'), infoLink('tease_more'));
  const panelClose = closeButton('tease_panel_close');
  panel.append(panelClose);

  let open = -1;
  const buttons = FEATURES.map(([key], i) => {
    const b = node('button', 'btn-icon pro-tease-btn');
    b.type = 'button';
    b.setAttribute('aria-controls', panel.id);
    const tag = node('span', 'pro-tag');
    tag.textContent = 'PRO';
    b.append(node('span', '', key), tag);
    b.addEventListener('click', () => showPanel(open === i ? -1 : i));
    return b;
  });
  const row = node('div', 'pro-tease-row');
  row.append(...buttons);
  topbar.after(row, panel);

  function showPanel(i) {
    open = i;
    panel.classList.toggle('show', i >= 0);
    texts.forEach((p, k) => { p.hidden = k !== i; });
    buttons.forEach((b, k) => {
      b.setAttribute('aria-expanded', String(k === i));
      b.classList.toggle('on', k === i);
    });
  }
  showPanel(-1);
  panelClose.addEventListener('click', () => {
    const from = buttons[open];
    showPanel(-1);
    if (from) from.focus();
  });

  const line = node('div', 'pro-tease-line');
  line.setAttribute('role', 'note');
  const text = node('span');
  text.append(node('span', '', 'tease_line'), document.createTextNode(' '), infoLink('tease_line_link'));
  const close = closeButton('tease_line_hide');
  line.append(text, close);
  support.before(line);

  const links = [...panel.querySelectorAll('a'), ...line.querySelectorAll('a')];
  function localize() {
    const locale = window.i18n.currentLocale() || chrome.i18n.getUILanguage();
    for (const a of links) a.href = locale.startsWith('en') ? INFO_URL_EN : INFO_URL_DE;
    for (const b of [panelClose, close]) b.setAttribute('aria-label', window.i18n.getMsg(b.dataset.i18nTitle));
  }
  localize();
  document.addEventListener('i18n-applied', localize);

  close.addEventListener('click', async () => {
    line.classList.remove('show');
    try { await chrome.storage.local.set({ [HIDDEN_KEY]: true }); } catch {}
  });

  async function afterExport() {
    let got;
    try { got = await chrome.storage.local.get([HIDDEN_KEY, OLD_SNOOZE_KEY]); } catch { return; }
    if (got[HIDDEN_KEY] || Number(got[OLD_SNOOZE_KEY]) > Date.now()) return;
    line.classList.add('show');
  }

  function hideLine() { line.classList.remove('show'); }

  window.ProTeaser = { afterExport, hideLine };
})();
