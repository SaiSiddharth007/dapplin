/* Dapplin works without a network. The shell is stored on first visit; every voice and picture is stored as it is used. */
const V = '__VERSION__', SHELL = 'dapplin-shell-' + V, MEDIA = 'dapplin-media-1', FILES = __FILES__;
self.addEventListener('install', e => { e.waitUntil(caches.open(SHELL).then(c => Promise.all(FILES.map(f => c.add(new Request(f, { cache: 'reload' }))))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('dapplin-shell-') && k !== SHELL).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const store = async (name, req) => { const c = await caches.open(name), hit = await c.match(req, { ignoreVary: true }); if (hit) return hit; const r = await fetch(req); if (r.ok && r.status === 200) c.put(req, r.clone()).catch(() => {}); return r; };
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') { e.respondWith((async () => { const c = await caches.open(SHELL), old = await c.match('/'); try { const net = fetch(e.request); return await (old ? Promise.race([net, new Promise((_, no) => setTimeout(no, 3000))]) : net); } catch { return old || Response.error(); } })()); return; }
  if (/^\/(v|p|c|s|k|z)\//.test(u.pathname)) e.respondWith(store(MEDIA, e.request).catch(() => Response.error()));
  else if (/^\/(assets|pip)\//.test(u.pathname) || FILES.includes(u.pathname)) e.respondWith(store(SHELL, e.request).catch(() => Response.error()));
});
