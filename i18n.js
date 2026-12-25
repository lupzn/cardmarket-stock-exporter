
let _overrideMsgs = null;
let _currentLocale = null;

async function loadLocale() {
  try {
    const { uiLocale } = await chrome.storage.local.get('uiLocale');
    if (uiLocale && uiLocale !== 'auto') {
      const resp = await fetch(chrome.runtime.getURL(`_locales/${uiLocale}/messages.json`));
      _overrideMsgs = await resp.json();
      _currentLocale = uiLocale;
    } else {
      _overrideMsgs = null;
      _currentLocale = chrome.i18n.getUILanguage().slice(0, 2) === 'de' ? 'de' : 'en';
    }
  } catch (e) {
    console.warn('[i18n] loadLocale failed:', e);
    _overrideMsgs = null;
  }
}

async function setLocale(locale) {
  await chrome.storage.local.set({ uiLocale: locale });
  await loadLocale();
  applyI18n();
}

function currentLocale() { return _currentLocale; }

function fillMsg(entry, vars) {
  let s = entry.message;
  if (entry.placeholders) {
    for (const [pname, pval] of Object.entries(entry.placeholders)) {
      const idx = parseInt(String(pval.content).replace('$', ''), 10) - 1;
      const v = vars[idx] != null ? String(vars[idx]) : '';
      s = s.replace(new RegExp('\\$' + pname.toUpperCase() + '\\$', 'g'), () => v);
    }
  }
  return s;
}

function getMsg(key, vars = []) {
  if (_overrideMsgs && _overrideMsgs[key]) return fillMsg(_overrideMsgs[key], vars);
  const m = chrome.i18n.getMessage(key, vars);
  return m || key;
}

function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (!key) return;
    el.textContent = getMsg(key);
  });
  root.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (!key) return;
    el.innerHTML = getMsg(key);
  });
  root.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.dataset.i18nTitle;
    if (!key) return;
    el.title = getMsg(key);
  });
  root.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (!key) return;
    el.placeholder = getMsg(key);
  });
  document.dispatchEvent(new Event('i18n-applied'));
}

const WRITTEN_MAX = 6000;
const _writtenPairs = new Map();
const _writtenKeys = new Map();
let _bothMsgs = null;

function keepNewest(map, key, value) {
  map.delete(key);
  map.set(key, value);
  if (map.size > WRITTEN_MAX) map.delete(map.keys().next().value);
}

function notePair(de, en) {
  if (typeof de !== 'string' || typeof en !== 'string') return;
  if (de === en) return;
  const recent = [..._writtenPairs.values()].slice(-40);
  for (const [d, e] of recent) {
    if (d !== de && de.includes(d) && en.includes(d)) en = en.split(d).join(e);
    if (e !== en && de.includes(e) && en.includes(e)) de = de.split(e).join(d);
  }
  keepNewest(_writtenPairs, de + '\u0000' + en, [de, en]);
}

function noteKey(key, vars = []) {
  keepNewest(_writtenKeys, key + '\u0000' + vars.join('\u0000'), [key, vars]);
}

async function translateWritten(roots) {
  const target = _currentLocale;
  if (!_bothMsgs) {
    const load = async (l) => (await fetch(chrome.runtime.getURL(`_locales/${l}/messages.json`))).json();
    const [de, en] = await Promise.all([load('de'), load('en')]);
    _bothMsgs = { de, en };
  }
  if (target !== _currentLocale) return;
  const from = target === 'en' ? 0 : 1;
  const pairs = [..._writtenPairs.values()];
  for (const [key, vars] of _writtenKeys.values()) {
    if (_bothMsgs.de[key] && _bothMsgs.en[key]) pairs.push([fillMsg(_bothMsgs.de[key], vars), fillMsg(_bothMsgs.en[key], vars)]);
  }
  const whole = new Map(pairs.map(p => [p[from].trim(), p[1 - from].trim()]));
  const parts = pairs.filter(p => p[from].length >= 12 && p[0] !== p[1]).sort((a, b) => b[from].length - a[from].length);
  for (const root of roots) {
    if (!root) continue;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const n = walker.currentNode;
      const old = n.nodeValue;
      const bare = old.trim();
      if (!bare) continue;
      let s = old;
      if (whole.has(bare)) s = old.replace(bare, () => whole.get(bare));
      else for (const p of parts) if (s.includes(p[from])) s = s.split(p[from]).join(p[1 - from]);
      if (s !== old) n.nodeValue = s;
    }
  }
}

window.i18n = { notePair, noteKey, translateWritten, loadLocale, setLocale, getMsg, applyI18n, currentLocale };
