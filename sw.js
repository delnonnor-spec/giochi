// Salva i file sul telefono. Se cambi la pagina, aumenta il numero della versione.
const V='giochi-v2',F=['./','index.html','lexend.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png',...['denari','coppe','spade','bastoni','cane','pizza','pallone','auto','banana','rana','razzo','fragola'].map(n=>'img/'+n+'.webp')];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('giochi-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
