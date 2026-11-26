// The Pages deployment replaces this marker with its commit SHA. An update waits for
// previous app windows to close, so an open lesson can finish with its own edition.
const release = '__ATLAS_RELEASE__';
const deployedRelease = /^[0-9a-f]{40,64}$/.test(release);
const scope = new URL(self.registration.scope);
const cachePrefix = 'lesson-atlas:' + scope.pathname + ':';
const shellName = cachePrefix + 'shell:' + release;
const audioName = cachePrefix + 'audio:' + release;
const shellFiles = new Set([
  'index.html', 'concept.html', 'manifest.webmanifest', 'pwa.js', 'mark.svg',
  'credits.html', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',
  'style.css', 'locale.css', 'study-aids.css', 'figures.css', 'figures-database.css',
  'ui-en.js', 'locale.js', 'courses.js', 'labs.js', 'app.js', 'scenes.js',
  'reader.js', 'recall.js', 'quiz.js', 'tutor.js', 'concepts.js', 'concept-page.js',
  'figures-database.js', 'figures.js', 'glossary.js', 'actions.js',
  'data-science.json', 'data-science-en.json', 'leaf-patch.webp', 'memory-storage.webp'
]);

self.addEventListener('install', event => {
  const files = Array.from(shellFiles, file => new Request(new URL(file, scope), { cache: 'reload' }));
  event.waitUntil(caches.open(shellName).then(cache => cache.addAll(files)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(cachePrefix) &&
      key !== shellName && key !== audioName).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function staticFile(file) {
  const url = new URL(file, scope);
  const cache = await caches.open(shellName);
  const cached = await cache.match(url);
  if (deployedRelease && cached) return cached;
  // A manually hosted copy might have no release stamp. Revalidate it when online.
  try {
    const response = await fetch(url, { cache: 'no-cache' });
    if (response.ok) {
      await cache.put(url, response.clone()).catch(() => {});
      return response;
    }
    return cached || response;
  } catch (error) {
    if (cached) return cached;
    throw error;
  }
}

async function requestedAudio(request) {
  // Fetch complete short MP3s on first play. Storing partial (206) responses is
  // unsupported in Cache Storage and would leave gaps when playing offline.
  const url = new URL(request.url);
  const cache = await caches.open(audioName);
  let recording = await cache.match(url);
  if (!recording) {
    recording = await fetch(url);
    if (recording.status !== 200) return recording;
    await cache.put(url, recording.clone()).catch(() => {});
  }
  const range = request.headers.get('Range');
  if (!range) return recording;

  const match = /^bytes=(\d*)-(\d*)$/i.exec(range.trim());
  // A complete 200 response is a valid fallback for unsupported multi-range requests.
  if (!match || (!match[1] && !match[2])) return recording;
  const blob = await recording.blob();
  const start = match[1] ? Number(match[1]) : Math.max(0, blob.size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(blob.size - 1, Number(match[2])) : blob.size - 1;
  if (end < start || start >= blob.size) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + blob.size } });
  }
  return new Response(blob.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes',
      'Content-Length': String(end - start + 1),
      'Content-Range': 'bytes ' + start + '-' + end + '/' + blob.size
    }
  });
}

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin ||
      !url.pathname.startsWith(scope.pathname)) return;
  const path = url.pathname.slice(scope.pathname.length);
  const file = path || 'index.html';
  if (shellFiles.has(file)) event.respondWith(staticFile(file));
  else if (/^audio(?:-en)?\/[\w-]+\.mp3$/.test(path)) event.respondWith(requestedAudio(request));
});
