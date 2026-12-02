/* Service worker pro Wisp & Moss.
 *
 * Pravidlo číslo jedna: po nasazení nesmí nikdo zůstat viset na starém
 * script.js. Proto se HTML tahá vždycky ze sítě a statika se sice servíruje
 * z cache (aby to bylo rychlé), ale na pozadí se rovnou přepisuje novou
 * verzí. Při další návštěvě je aktuální.
 *
 * Když měníš seznam PRECACHE, zvyš VERSION — jinak se stará cache nezahodí.
 * Po zvýšení VERSION spusť `node tools/verze.js`, ať HTML odkazuje na stejnou
 * verzi stylů a skriptů.
 */

const VERSION = 'v30';
const CACHE = `teaseyou-${VERSION}`;

// Styly a skripty mají v HTML adresu s verzí (style.css?v=23). Nové HTML si
// tak vždycky stáhne skript a styly ke stejné verzi a nikdy nedostane
// starší script.js z cache. Verzi v HTML dorovná `node tools/verze.js`.
const V = VERSION.replace(/^v/, '');
const VERZOVANE = ['./style.css', './db.js', './i18n-sk.js', './bank.js', './recipe.js', './icons.js', './script.js'];

// Minimum, aby se web offline vůbec vykreslil.
const PRECACHE = [
    './',
    './index.html',
    './offline.html',
    './config.js',
    ...VERZOVANE.map(u => `${u}?v=${V}`),
    './manifest.json',
    './favicon.svg',
    './favicon.ico',
    './icon-192.png',
    './fonts/unbounded-latin-600-700.woff2',
    './fonts/unbounded-cs-sk-600-700.woff2',
    './fonts/albert-sans-latin-400-700.woff2',
    './fonts/albert-sans-cs-sk-400-700.woff2',
    './fonts/fraunces-amp-600-italic.woff2',
    './fonts/caveat-latin-700.woff2',
    './fonts/caveat-latin-ext-700.woff2',
    './img/potvory/zvedava.svg'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE)
            // Jeden chybějící soubor nesmí shodit celou instalaci,
            // proto po jednom a chyby jen spolknout.
            .then(cache => Promise.all(
                PRECACHE.map(url => cache.add(url).catch(() => {}))
            ))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys.filter(key => key !== CACHE).map(key => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    const req = event.request;

    // POST na Formspree, widget Packety, Google Fonts, Supabase — do toho
    // nesaháme. Data z databáze si web cachuje sám a čerstvá chce vždycky.
    if (req.method !== 'GET') return;
    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    // Administrace jede vždycky čistě ze sítě. Zastaralý admin.js by mohl
    // zapisovat do databáze podle starých pravidel. Platí i pro sdílené
    // skripty, které si administrace bere z kořene (../db.js, ../recipe.js).
    if (url.pathname.includes('/admin/')) return;
    if (req.referrer && new URL(req.referrer).pathname.includes('/admin/')) return;

    // Navigace: vždy síť. Bez připojení padáme na uloženou homepage,
    // a když ani ta není, na offline stránku.
    if (req.mode === 'navigate') {
        event.respondWith(
            fetch(req)
                .then(res => {
                    // Jako offline zálohu ukládáme jen hlavní stránku — ne
                    // 404 nebo cokoliv jiného, co by ji v cache přepsalo.
                    if (res.ok && /\/(index\.html)?$/.test(url.pathname)) {
                        const copy = res.clone();
                        caches.open(CACHE).then(cache => cache.put('./index.html', copy));
                    }
                    return res;
                })
                .catch(() => caches.match('./index.html')
                    .then(cached => cached || caches.match('./offline.html')))
        );
        return;
    }

    // config.js: nejdřív síť. Po vyplnění klíčů k Supabase se musí
    // projevit hned, ne až při další návštěvě.
    if (url.pathname.endsWith('/config.js')) {
        event.respondWith(
            fetch(req)
                .then(res => {
                    if (res && res.ok) {
                        const copy = res.clone();
                        caches.open(CACHE).then(cache => cache.put(req, copy));
                    }
                    return res;
                })
                .catch(() => caches.match(req))
        );
        return;
    }

    // Statika: vrať z cache hned, ale stáhni čerstvou verzi na pozadí.
    event.respondWith(
        caches.match(req).then(cached => {
            const fresh = fetch(req)
                .then(res => {
                    if (res && res.ok) {
                        const copy = res.clone();
                        caches.open(CACHE).then(cache => cache.put(req, copy));
                    }
                    return res;
                })
                .catch(() => cached);
            return cached || fresh;
        })
    );
});
