const CACHE_NAME = 'kinder-app-v1';
const ASSETS = [
    './',
    './index.html',
    './css/style.css',
    './js/app.js',
    './js/utils/storage.js',
    './js/utils/sound.js',
    './js/components/ui.js',
    './js/components/layout.js',
    './js/screens/home.js',
    './js/screens/literacy.js',
    './js/screens/numeracy.js',
    './js/screens/shapes.js',
    './js/screens/science.js',
    './js/screens/social.js',
    './js/screens/art.js',
    './js/screens/finemotor.js',
    './js/screens/calendar.js',
    './js/screens/assessment.js',
    './js/screens/dashboard.js'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => response || fetch(e.request))
    );
});
