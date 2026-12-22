(function () {
  const INFO_URL_DE = 'https://lupzn.de/stock-exporter-pro';
  const INFO_URL_EN = 'https://lupzn.de/en/stock-exporter-pro';
  const SNOOZE_KEY = 'proHintSnoozedUntil';
  const SNOOZE_MS = 30 * 86400000;

  const css = document.createElement('style');
  css.textContent = `
.pro-tease-btn .pro-tag { font-size:9px; font-weight:800; letter-spacing:.05em; color:#141821; background:#ffc439; border-radius:3px; padding:1px 4px; margin-left:5px; }
.pro-tease-panel { display:none; background:var(--panel); border:1px solid var(--line); border-radius:8px; padding:10px 12px; margin:0 0 12px; font-size:11px; color:var(--fg-dim); line-height:1.5; }
.pro-tease-panel.show { display:block; }
.pro-tease-panel p { margin:0 0 6px; }
.pro-tease-panel a, .pro-tease-line a { color:var(--accent-hi); font-weight:600; text-decoration:none; }
.pro-tease-panel a:hover, .pro-tease-line a:hover { text-decoration:underline; }
.pro-tease-line { display:none; align-items:flex-start; gap:10px; margin-top:12px; padding:8px 10px; background:var(--panel); border:1px solid var(--line); border-radius:8px; font-size:10.5px; color:var(--fg-dim); line-height:1.5; }
.pro-tease-line.show { display:flex; }
.pro-tease-line span { flex:1; }
.pro-tease-line button { width:auto; margin:0; padding:0 4px; background:transparent; color:var(--fg-faint); border:0; font-size:14px; line-height:1; cursor:pointer; }
.pro-tease-line button:hover:not(:disabled) { background:transparent; color:var(--fg); }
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

  const detach = document.getElementById('detach');
  const topbar = document.querySelector('.topbar');
  const support = document.querySelector('.support');
  if (!detach || !topbar || !support) return;

  const btn = node('button', 'btn-icon pro-tease-btn');
  btn.type = 'button';
  btn.setAttribute('aria-expanded', 'false');
  btn.append(node('span', '', 'tease_btn'));
  const tag = node('span', 'pro-tag');
  tag.textContent = 'PRO';
  btn.append(tag);
  detach.before(btn);

  const panel = node('div', 'pro-tease-panel');
  panel.id = 'proTeasePanel';
  btn.setAttribute('aria-controls', panel.id);
  panel.append(node('p', '', 'tease_panel_1'), node('p', '', 'tease_panel_more'), node('p', '', 'tease_panel_2'), infoLink('tease_more'));
  topbar.after(panel);

  btn.addEventListener('click', () => {
    const open = panel.classList.toggle('show');
    btn.setAttribute('aria-expanded', String(open));
  });

  const line = node('div', 'pro-tease-line');
  line.setAttribute('role', 'note');
  const text = node('span');
  text.append(node('span', '', 'tease_line'), document.createTextNode(' '), infoLink('tease_line_link'));
  const close = node('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('data-i18n-title', 'tease_line_hide');
  line.append(text, close);
  support.before(line);

  const links = [...panel.querySelectorAll('a'), ...line.querySelectorAll('a')];
  function localize() {
    const locale = window.i18n.currentLocale() || chrome.i18n.getUILanguage();
    for (const a of links) a.href = locale.startsWith('en') ? INFO_URL_EN : INFO_URL_DE;
    close.setAttribute('aria-label', window.i18n.getMsg('tease_line_hide'));
  }
  localize();
  document.addEventListener('i18n-applied', localize);

  close.addEventListener('click', async () => {
    line.classList.remove('show');
    try { await chrome.storage.local.set({ [SNOOZE_KEY]: Date.now() + SNOOZE_MS }); } catch {}
  });

  async function afterExport() {
    let got;
    try { got = await chrome.storage.local.get(SNOOZE_KEY); } catch { return; }
    if (Number(got[SNOOZE_KEY]) > Date.now()) return;
    line.classList.add('show');
  }

  window.ProTeaser = { afterExport };
})();
