// نور الإيمان — عامل الخدمة (v23)
// يخزّن واجهة التطبيق كاملة (HTML + CSS + JS + البيانات) لتعمل دون إنترنت.
// الصوت يُخزَّن في كاش مستقل (noor-audio-v1) من داخل الصفحة، والخطوط في noor-fonts-v1.
const CACHE_NAME = 'noor-al-iman-v23';
const FONT_CACHE = 'noor-fonts-v1';
const AUDIO_CACHE = 'noor-audio-v1';

// كل ملفات الواجهة — أي ملف جديد لازم يتسجّل هنا وإلا يفشل التطبيق دون إنترنت
const SHELL_FILES = [
  './',
  './index.html',
  './manifest.json',

  // الأنماط
  './css/base.css',
  './css/listen.css',
  './css/share.css',
  './css/screens.css',
  './css/features.css',
  './css/splash.css',
  './css/v23.css',

  // البيانات المحلية
  './data/adhkar-data.js',
  './data/asma-data.js',
  './data/duas-data.js',

  // النواة والميزات
  './js/core.js',
  './js/tafsir-search.js',
  './js/reciter-asma.js',
  './js/khatma.js',
  './js/mushaf.js',
  './js/review.js',
  './js/ayah-of-day.js',
  './js/onboarding.js',
  './js/settings.js',
  './js/offline-tafsir.js',
  './js/notes-install.js',
  './js/ayah-panel.js',
  './js/search-local.js',
  './js/device-storage.js',
  './js/bookmarks.js',
  './js/splash.js',
  './js/recent-plays.js',
  './js/duas.js',

  // الأيقونات والشعار
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './artwork/noor-artwork-96.png',
  './artwork/noor-artwork-192.png',
  './artwork/noor-artwork-512.png'
];

// نص القرآن ثابت لا يتغيّر، فهو آمن للتخزين الدائم
const CACHEABLE_STATIC_DATA = ['https://api.alquran.cloud/v1/quran/quran-uthmani'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // تسجيل فردي: ملف واحد ناقص لا يُسقِط بقية الحزمة
    const results = await Promise.allSettled(
      SHELL_FILES.map((f) => cache.add(new Request(f, { cache: 'reload' })))
    );
    const failed = [];
    results.forEach((r, i) => { if (r.status === 'rejected') failed.push(SHELL_FILES[i]); });
    if (failed.length) console.warn('[SW v23] ملفات لم تُخزَّن:', failed.join(', '));
    self.__precacheFailures = failed;
  })());
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((k) => k !== CACHE_NAME && k !== FONT_CACHE && k !== AUDIO_CACHE && !k.startsWith('noor-audio-') && !k.startsWith('noor-tafsir') && !k.startsWith('noor-tajweed') && !k.startsWith('noor-adhkar'))
      .map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  const d = event.data || {};
  if (d.type === 'SKIP_WAITING') self.skipWaiting();
  if (d.type === 'PRECACHE_STATUS' && event.source) {
    event.source.postMessage({ type: 'PRECACHE_STATUS', failures: self.__precacheFailures || [] });
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = req.url;

  // نص القرآن الكامل: Cache-first
  if (CACHEABLE_STATIC_DATA.includes(url)) {
    event.respondWith(caches.match(req).then((cached) => cached || fetch(req).then((res) => {
      if (res && res.ok) { const clone = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(req, clone)); }
      return res;
    })));
    return;
  }

  const isRemoteData =
    url.includes('mp3quran.net') || url.includes('everyayah.com') ||
    url.includes('alquran.cloud') || url.includes('aladhan.com') ||
    url.includes('quran.com') || url.includes('radiojar.com') ||
    url.includes('hisnmuslim.com');

  // الخطوط: Cache-first بعد أول تحميل
  if (url.includes('fonts.googleapis.com') || url.includes('fonts.gstatic.com')) {
    event.respondWith(caches.open(FONT_CACHE).then((cache) =>
      cache.match(req).then((cached) => cached || fetch(req).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
        return res;
      }).catch(() => cached))));
    return;
  }

  // لا نتدخّل في البث الصوتي أو طلبات الـAPI الخارجية
  if (isRemoteData || req.destination === 'audio') return;

  // بقية ملفات التطبيق: Cache-first مع تحديث في الخلفية
  event.respondWith(caches.match(req).then((cached) => {
    const network = fetch(req).then((res) => {
      if (res && res.ok) { const clone = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(req, clone)); }
      return res;
    }).catch(() => cached || caches.match('./index.html'));
    return cached || network;
  }));
});
