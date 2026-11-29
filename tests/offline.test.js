const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const { test } = require('node:test');

const script = readFileSync(join(__dirname, '../app/sw.js'), 'utf8');
const scope = 'https://example.test/khata/';

function worker(network) {
  const events = new Map();
  const cached = new Map();
  const deleted = [];
  let forcedActivation = 0, forcedClaim = 0;
  const cache = {
    async addAll(requests) {
      for (const request of requests) cached.set(request.url, request.url);
    },
    async match(url) { return cached.get(url); }
  };
  runInNewContext(script, {
    URL, Request, Response, fetch: network,
    self: {
      registration: { scope }, clients: { async claim() { forcedClaim++; } }, async skipWaiting() { forcedActivation++; },
      addEventListener: (name, callback) => events.set(name, callback)
    },
    caches: {
      async open() { return cache; },
      async keys() { return ['unrelated-cache', 'voice-khata-shell:/khata/:v48', 'voice-khata-shell:/khata/:v49', 'voice-khata-shell:/khata/:v50', 'voice-khata-shell:/khata/:v51', 'voice-khata-shell:/khata/:v52', 'voice-khata-shell:/khata/:v53', 'voice-khata-shell:/khata/:v54', 'voice-khata-shell:/khata/:v55', 'voice-khata-shell:/khata/:v56', 'voice-khata-shell:/khata/:v57', 'voice-khata-shell:/khata/:v58', 'voice-khata-shell:/khata/:v59', 'voice-khata-shell:/khata/:v60', 'voice-khata-shell:/khata/:v61', 'voice-khata-shell:/khata/:v62', 'voice-khata-shell:/khata/:v63', 'voice-khata-shell:/khata/:v64', 'voice-khata-shell:/khata/:v65', 'voice-khata-shell:/khata/:v66', 'voice-khata-shell:/khata/:v67', 'voice-khata-shell:/khata/:v68', 'voice-khata-shell:/khata/:v69', 'voice-khata-shell:/khata/:v70', 'voice-khata-shell:/khata/:v71', 'voice-khata-shell:/khata/:v72', 'voice-khata-shell:/khata/:v73', 'voice-khata-shell:/khata/:v74', 'voice-khata-shell:/khata/:v75', 'voice-khata-shell:/khata/:v76', 'voice-khata-shell:/khata/:v77', 'voice-khata-shell:/khata/:v78', 'voice-khata-shell:/khata/:v79', 'voice-khata-shell:/khata/:v80', 'voice-khata-shell:/khata/:v81', 'voice-khata-shell:/khata/:v82']; },
      async delete(name) { deleted.push(name); }
    }
  });
  return {
    cached, deleted, forced: () => [forcedActivation, forcedClaim],
    lifecycle(name) {
      let work;
      events.get(name)({ waitUntil: value => { work = value; } });
      return work;
    },
    request(url, method = 'GET') {
      let response;
      events.get('fetch')({ request: { url, method }, respondWith: value => { response = value; } });
      return response;
    }
  };
}

test('caches the app shell, serves offline practice navigation and preserves unrelated caches', async () => {
  const app = worker(async () => { throw Error('Offline'); });
  await app.lifecycle('install');
  await app.lifecycle('activate');
  const filenames = ['index.html', 'khata-core.js', 'backup-crypto.js', 'manifest.json', 'icons/voice-khata-192.png', 'icons/voice-khata-512.png'];
  assert.deepEqual([...app.cached.keys()], filenames.map(file => scope + file));
  assert.deepEqual(app.deleted, ['voice-khata-shell:/khata/:v48', 'voice-khata-shell:/khata/:v49', 'voice-khata-shell:/khata/:v50', 'voice-khata-shell:/khata/:v51', 'voice-khata-shell:/khata/:v52', 'voice-khata-shell:/khata/:v53', 'voice-khata-shell:/khata/:v54', 'voice-khata-shell:/khata/:v55', 'voice-khata-shell:/khata/:v56', 'voice-khata-shell:/khata/:v57', 'voice-khata-shell:/khata/:v58', 'voice-khata-shell:/khata/:v59', 'voice-khata-shell:/khata/:v60', 'voice-khata-shell:/khata/:v61', 'voice-khata-shell:/khata/:v62', 'voice-khata-shell:/khata/:v63', 'voice-khata-shell:/khata/:v64', 'voice-khata-shell:/khata/:v65', 'voice-khata-shell:/khata/:v66', 'voice-khata-shell:/khata/:v67', 'voice-khata-shell:/khata/:v68', 'voice-khata-shell:/khata/:v69', 'voice-khata-shell:/khata/:v70', 'voice-khata-shell:/khata/:v71', 'voice-khata-shell:/khata/:v72', 'voice-khata-shell:/khata/:v73', 'voice-khata-shell:/khata/:v74', 'voice-khata-shell:/khata/:v75', 'voice-khata-shell:/khata/:v76', 'voice-khata-shell:/khata/:v77', 'voice-khata-shell:/khata/:v78', 'voice-khata-shell:/khata/:v79', 'voice-khata-shell:/khata/:v80', 'voice-khata-shell:/khata/:v81']);
  assert.equal(await app.request(scope + '?practice=1'), scope + 'index.html');
  assert.equal(await app.request(scope + 'khata-core.js'), scope + 'khata-core.js');
  assert.equal(await app.request(scope + 'manifest.json'), scope + 'manifest.json');
  assert.equal(await app.request(scope + 'icons/voice-khata-192.png'), scope + 'icons/voice-khata-192.png');
});

test('uses the network before install and keeps the installed page and parser paired', async () => {
  const app = worker(async request => new Response(request.url));
  assert.equal(await (await app.request(scope + '?v=2')).text(), scope + '?v=2');
  assert.equal(app.request(scope, 'POST'), undefined);
  assert.equal(app.request(scope + 'api/ledger'), undefined);
  assert.equal(app.request('https://other.test/index.html'), undefined);
  await app.lifecycle('install');
  assert.equal(await app.request(scope + '?practice=1'), scope + 'index.html');
  assert.equal(await app.request(scope + 'khata-core.js'), scope + 'khata-core.js');
  assert.equal(await (await app.request(scope + 'manifest.json')).text(), scope + 'manifest.json');
  const unavailable = new Response('Temporarily unavailable', { status: 503 });
  const missing = new Response('Not found', { status: 404 });
  const intermittent = worker(async request => request.url.endsWith('v=missing') ? missing : unavailable);
  assert.equal(await intermittent.request(scope), unavailable);
  assert.equal(await intermittent.request(scope + '?v=missing'), missing);
  await intermittent.lifecycle('install');
  assert.equal(await intermittent.request(scope + '?practice=1'), scope + 'index.html');
  assert.equal(await intermittent.request(scope + 'khata-core.js'), scope + 'khata-core.js');
  assert.equal(await intermittent.request(scope + '?v=missing'), scope + 'index.html');
});

test('app updates do not seize an open client and incomplete shell caches fail safely', async () => {
  let calls=0;
  const app=worker(async request=>{calls++;return new Response(request.url);});
  await app.lifecycle('install');await app.lifecycle('activate');
  assert.deepEqual(app.forced(),[0,0]);
  app.cached.delete(scope+'khata-core.js');
  assert.equal((await app.request(scope)).status,503);
  assert.equal((await app.request(scope+'khata-core.js')).status,503);
  assert.equal(calls,0);
});

test('encrypted backup engine is part of the coherent offline executable shell',async()=>{
  const app=worker(async request=>new Response(request.url));
  await app.lifecycle('install');
  assert.equal(await app.request(scope+'backup-crypto.js'),scope+'backup-crypto.js');
  app.cached.delete(scope+'backup-crypto.js');
  for(const file of ['','khata-core.js','backup-crypto.js'])
    assert.equal((await app.request(scope+file)).status,503);
});
