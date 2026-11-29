'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { webcrypto } = require('node:crypto');
const K = require('../app/backup-crypto');
const password = 'a long unique test passphrase';
const data = JSON.stringify({ version: 3, entries: [{ name: 'రవి / रवि', amount: 123.45 }], journal: { events: [] } });
test('real Web Crypto round-trips Unicode, with independent salt and nonce on every export', async () => {
  const a = await K.encrypt(data, password, webcrypto), b = await K.encrypt(data, password, webcrypto);
  const aa = JSON.parse(a), bb = JSON.parse(b);
  assert.notEqual(aa.salt, bb.salt);
  assert.notEqual(aa.iv, bb.iv);
  assert.notEqual(aa.ciphertext, bb.ciphertext);
  assert.equal(a.includes('రవి'), false);
  assert.equal(a.includes(password), false);
  assert.equal(await K.decrypt(a, password, webcrypto), data);
  assert.equal(await K.decrypt(b, password, webcrypto), data);
});
test('wrong passphrases and modified ciphertext or authenticated metadata cannot decrypt', async () => {
  const raw = await K.encrypt(data, password, webcrypto), envelope = JSON.parse(raw);
  await assert.rejects(K.decrypt(raw, 'a different passphrase', webcrypto));
  const altered = { ...envelope, ciphertext: (envelope.ciphertext[0] === 'A' ? 'B' : 'A') + envelope.ciphertext.slice(1) };
  await assert.rejects(K.decrypt(JSON.stringify(altered), password, webcrypto));
  await assert.rejects(K.decrypt(JSON.stringify({ ...envelope, iterations: 1 }), password, webcrypto));
  await assert.rejects(K.decrypt(JSON.stringify({ ...envelope, version: 2 }), password, webcrypto));
});
test('malformed envelopes, short passwords and excessive sizes are rejected before derivation', async () => {
  assert.equal(K.passwordValid('short'), false);
  assert.equal(K.available({}), false);
  await assert.rejects(K.encrypt(data, 'short', webcrypto));
  await assert.rejects(K.encrypt('x'.repeat(8 * 1024 * 1024 + 1), password, webcrypto));
  await assert.rejects(K.decrypt('x'.repeat(K.MAX_ENVELOPE + 1), password, webcrypto));
  for (const invalid of ['{}', 'null', '{broken']) await assert.rejects(K.decrypt(invalid, password, webcrypto));
});
