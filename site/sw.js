/* Loquens — funcionamento offline */
const V = 'loquens-v27';
const CORE = [
  '/', '/index.html', '/manifest.webmanifest',
  '/favicon.ico', '/icones/favicon-v5.png', '/icones/apple-touch-icon-v5.png',
  '/icones/icon-192-v5.png', '/icones/icon-512-v5.png', '/icones/icon-maskable-192-v5.png', '/icones/icon-maskable-512-v5.png',
  '/img/emblema-escura.png', '/img/emblema-clara.png',
  '/img/abertura-escura.jpg', '/img/abertura-clara.jpg', '/img/abertura-emblema-escura.png', '/img/abertura-emblema-clara.png', '/img/abertura-nome-escura.png', '/img/abertura-nome-clara.png',
  '/sons/pagina-1.mp3', '/sons/pagina-2.mp3', '/sons/pagina-3.mp3', '/sons/pagina-4.mp3',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'
];
// Bibliotecas e fontes que podem ficar guardadas (não mudam)
const STATIC_HOSTS = ['cdnjs.cloudflare.com', 'www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c =>
    Promise.all(CORE.map(u => c.add(new Request(u, { mode: u.startsWith('http') ? 'no-cors' : 'same-origin', cache: 'reload' })).catch(() => {})))
  ).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Login e banco de dados do Firebase: nunca interceptar
  if (u.pathname.startsWith('/__/') || /googleapis\.com$/.test(u.hostname) && u.hostname !== 'fonts.googleapis.com') return;
  // Arquivo de versão: sempre buscar no servidor
  if (u.pathname === '/version.json') return;
  if (u.hostname.includes('firebase') || u.hostname.includes('identitytoolkit') || u.hostname.includes('securetoken')) return;

  // Página do app: tenta a versão nova; sem internet, usa a guardada
  if (r.mode === 'navigate' || (u.origin === location.origin && (u.pathname === '/' || u.pathname.endsWith('.html')))) {
    e.respondWith(fetch(r).then(res => {
      const cp = res.clone(); caches.open(V).then(c => c.put('/index.html', cp)); return res;
    }).catch(() => caches.match('/index.html')));
    return;
  }

  // Arquivos do site, bibliotecas e fontes: usa o guardado e atualiza em segundo plano
  if (u.origin === location.origin || STATIC_HOSTS.includes(u.hostname)) {
    e.respondWith(caches.match(r, { ignoreVary: true }).then(hit => {
      const net = fetch(r).then(res => {
        if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); }
        return res;
      }).catch(() => hit);
      return hit || net;
    }));
  }
});
