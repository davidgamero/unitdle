import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { createHash } from 'node:crypto';

async function files(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map(async entry => entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)]))).flat();
}
const dir = 'dist';
const manifest = { name: 'Unitdle', short_name: 'Unitdle', id: './', start_url: './', scope: './', display: 'standalone', background_color: '#f4f7f3', theme_color: '#397857', icons: [192, 512].map(size => ({ src: `./pwa-${size}.png`, sizes: `${size}x${size}`, type: 'image/png' })) };
await writeFile(join(dir, 'manifest.webmanifest'), JSON.stringify(manifest));
const paths = (await files(dir)).map(path => relative(dir, path)).filter(path => path !== 'sw.js').sort();
const hash = createHash('sha256');
for (const path of paths) hash.update(path).update(await readFile(join(dir, path)));
await writeFile(join(dir, 'sw.js'), `const CACHE = 'unitdle-${hash.digest('hex').slice(0, 12)}';
const ROOT = new URL('./', self.registration.scope);
const FILES = ${JSON.stringify(paths)};
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(path => new URL(path, ROOT).href))).then(() => self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('unitdle-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return;
  if (request.mode === 'navigate') event.respondWith(fetch(request).catch(async () => (await caches.open(CACHE)).match(new URL('index.html', ROOT))));
  else event.respondWith(caches.open(CACHE).then(cache => cache.match(url.href, { ignoreSearch: true })).then(cached => cached || fetch(request)));
});`);
