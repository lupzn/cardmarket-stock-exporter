import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const popupSource = readFileSync(new URL('../popup.js', import.meta.url), 'utf8');

function loadPopup(guides = {}) {
  const element = { addEventListener() {}, appendChild() {} };
  const cmTrendCache = Object.fromEntries(
    Object.entries(guides).map(([id, g]) => [id, { t: Date.now(), g }]),
  );
  const popup = {
    URLSearchParams,
    location: { search: '' },
    window: {},
    document: {
      getElementById: (id) => id === 'cardLangFilter' ? null : element,
      createElement: () => ({}),
      querySelectorAll: () => [],
    },
    chrome: {
      tabs: { query: async () => [] },
      storage: { local: { get: async () => ({ cmTrendCache }) } },
    },
  };
  runInNewContext(popupSource, popup, { filename: 'popup.js' });
  return popup;
}

function stockRow(idProduct, imageCode, expansionCode = imageCode) {
  return {
    idProduct,
    name: 'Example Card',
    expansionCode,
    productUrl: `https://www.cardmarket.com/en/Magic/Products/Singles/Example-Set/Example-Card-${idProduct}`,
    imageUrl: imageCode
      ? `https://product-images.s3.cardmarket.com/1/${imageCode}/${idProduct}/${idProduct}.jpg`
      : '',
  };
}

function printingColumns(popup, rows) {
  const csv = popup.buildCsv(rows);
  return Array.from(popup.parseCsv(csv).rows, (row) => [
    row.ExpansionCode, row.SetCode, row.CollectorNumber,
  ]);
}

test('a numeric stock image folder is not exported as a collector number', () => {
  const popup = loadPopup();
  assert.deepEqual(printingColumns(popup, [
    stockRow('900001', '42000'),
    stockRow('900002', '', '42000'),
    stockRow('900003', 'TST', 'TST 004a'),
    stockRow('900004', '40K'),
    stockRow('900005', '42000', '42000 061'),
  ]), [
    ['42000', '', ''],
    ['42000', '', '42000'],
    ['TST 004a', 'TST', '004a'],
    ['40K', '40K', ''],
    ['42000 061', '', '061'],
  ]);
});

test('trend data fills missing collector numbers and preserves existing codes', async () => {
  const popup = loadPopup({
    '900001|N': { num: '061' },
    '900002|N': { num: '063' },
    '900003|N': { num: '099' },
    '900004|N': { num: '061' },
  });
  const rows = [
    stockRow('900001', '42000'),
    stockRow('900002', 'T2'),
    stockRow('900003', 'T2', 'T2 007a'),
    stockRow('900004', 'OP01', 'OP01-001'),
  ];

  await popup.attachTrends({ id: 1 }, rows, 0);

  assert.deepEqual(printingColumns(popup, rows), [
    ['42000 061', '', '061'],
    ['T2 063', 'T2', '063'],
    ['T2 007a', 'T2', '007a'],
    ['OP01-001', 'OP01-001', ''],
  ]);
});
