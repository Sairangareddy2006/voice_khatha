const scope = new URL(self.registration.scope);
const cachePrefix = 'voice-khata-shell:' + scope.pathname + ':';
const cacheName = cachePrefix + 'v66';
const indexUrl = new URL('index.html', scope).href;
const parserUrl = new URL('khata-core.js', scope).href;
const shellAssets = [
  indexUrl,
  ...['khata-core.js', 'manifest.json', 'icons/voice-khata-192.png', 'icons/voice-khata-512.png']
    .map(file => new URL(file, scope).href)
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(shellAssets.map(url => new Request(url, { cache: 'reload' })));
    // Let existing clients finish with their installed shell. Do not force an
    // activation while a transaction or older page is still open.
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(cachePrefix) && name !== cacheName)
      .map(name => caches.delete(name)));
    // New navigations receive this version naturally after old clients close.
  })());
});

self.addEventListener('fetch', event => {
  const requested = new URL(event.request.url);
  if (event.request.method !== 'GET' || requested.origin !== scope.origin) return;
  const resource = requested.origin + requested.pathname;
  const cachedUrl = resource === scope.href ? indexUrl : shellAssets.find(url => url === resource);
  if (!cachedUrl) return;
  event.respondWith((async () => {
    const readCached = async () => {
      try {
        return await (await caches.open(cacheName)).match(cachedUrl);
      } catch {
        return undefined;
      }
    };
    // Page and parser are installed together. Serving only one from the live
    // server could combine incompatible versions during a partial update.
    if (cachedUrl === indexUrl || cachedUrl === parserUrl) {
      // If either half was evicted, avoid mixing an old shell with a newer
      // network parser. An entirely absent cache still allows first-load use.
      let page, parser;
      try {
        const cache = await caches.open(cacheName);
        [page, parser] = await Promise.all([cache.match(indexUrl), cache.match(parserUrl)]);
      } catch {
        return new Response('App cache unavailable. Reopen Voice Khata online.', { status: 503 });
      }
      if (page && parser) return cachedUrl === indexUrl ? page : parser;
      if (page || parser) return new Response('Incomplete app cache. Reopen Voice Khata online.', { status: 503 });
    }
    let response;
    let failure;
    try {
      response = await fetch(event.request);
    } catch (error) {
      failure = error;
    }
    if (response && response.status < 500) return response;
    const cached = await readCached();
    if (cached) return cached;
    if (response) return response;
    throw failure;
  })());
});
