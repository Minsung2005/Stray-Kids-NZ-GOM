import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

function storage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: (key) => values.delete(key)
  };
}

function appFixture(selections) {
  const go = {
    id: 'soundwave', name: 'Soundwave', artist: 'Stray Kids', type: 'Album',
    deadline: '2026-12-31', paymentDeadline: '2026-12-31', status: 'open',
    items: [
      { id: 'soundwave-item', name: 'First', kind: 'set', price: 24, totalSlots: 5, options: ['Han'], claims: { Han: 0 } },
      { id: 'soundwave-item-123', name: 'Second', kind: 'set', price: 35, totalSlots: 5, options: ['Lee Know'], claims: { 'Lee Know': 0 } },
      { id: 'soundwave-item-456', name: 'Third', kind: 'merch', price: 12, stock: 5, claimed: 0, options: ['Standard set'] }
    ]
  };
  const state = { settings: { currency: 'NZD' }, orders: [go], shop: [], claims: [], payments: [], storeOrders: [] };
  const localStorage = storage({ 'go-manager-demo-v2': JSON.stringify(state) });
  const sessionStorage = storage({ 'go-claim': JSON.stringify(selections) });
  const elements = { '#app': {}, '#toast': { classList: { add() {}, remove() {} } }, '#claim-summary': {} };
  const handlers = {};
  const document = {
    querySelector: (selector) => elements[selector] || null,
    addEventListener: (event, handler) => { handlers[event] = handler; }
  };
  const window = { location: { hash: '#go/soundwave' }, addEventListener() {}, setTimeout() {}, clearTimeout() {} };
  const context = vm.createContext({ document, window, localStorage, sessionStorage, structuredClone, Intl, console });
  vm.runInContext(readFileSync(new URL('../app.js', import.meta.url), 'utf8'), context);
  return { context, elements, handlers, localStorage, sessionStorage };
}

test('claim summary, submission and stock use the selected dropdown prices', async () => {
  const fixture = appFixture({ 'soundwave-item-Han': 1, 'soundwave-item-123-Lee Know': 2, 'soundwave-item-456-Standard set': 1 });
  assert.match(fixture.elements['#claim-summary'].innerHTML, /Second · Lee Know × 2<\/span><b>\$70\.00/);
  assert.match(fixture.elements['#claim-summary'].innerHTML, /Third · Standard set × 1<\/span><b>\$12\.00/);
  assert.match(fixture.elements['#claim-summary'].innerHTML, /\$106\.00/);

  await fixture.handlers.submit({ preventDefault() {}, target: { id: 'claim-form', username: { value: '@joiner' } } });
  const state = JSON.parse(fixture.localStorage.getItem('go-manager-demo-v2'));
  assert.equal(state.claims[0].amount, 106);
  assert.equal(state.orders[0].items[0].claims.Han, 1);
  assert.equal(state.orders[0].items[1].claims['Lee Know'], 2);
  assert.equal(state.orders[0].items[2].claimed, 1);
  vm.runInContext('restoreClaimStock(state.claims[0])', fixture.context);
  const restored = vm.runInContext('JSON.stringify(state.orders[0].items)', fixture.context);
  const items = JSON.parse(restored);
  assert.equal(items[0].claims.Han, 0);
  assert.equal(items[1].claims['Lee Know'], 0);
  assert.equal(items[2].claimed, 0);
});

test('an unavailable selection blocks submission and can be cleared', async () => {
  const fixture = appFixture({ 'deleted-item-Han': 1 });
  assert.match(fixture.elements['#claim-summary'].innerHTML, /Clear selections/);
  await fixture.handlers.submit({ preventDefault() {}, target: { id: 'claim-form', username: { value: '@joiner' } } });
  assert.match(fixture.elements['#toast'].textContent, /no longer available/);
  assert.equal(JSON.parse(fixture.localStorage.getItem('go-manager-demo-v2')).claims.length, 0);
  await fixture.handlers.click({ target: { closest: () => ({ dataset: { action: 'clear-claim' } }) } });
  assert.equal(fixture.sessionStorage.getItem('go-claim'), null);
});
