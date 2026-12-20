const { test } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../server');

test('products API: filters work, array queries do not crash, headers set', async () => {
  const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}/api`;
  try {
    const all = await (await fetch(`${base}/products?search=OLIO`)).json();
    assert.ok(all.length > 0);
    const res = await fetch(`${base}/products?search=a&search=b`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(res.headers.get('x-powered-by'), null);
    assert.equal((await fetch(`${base}/products/999`)).status, 404);
  } finally {
    server.close();
  }
});
