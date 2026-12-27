// Lưu app vào máy để lần sau mở được cả khi mất mạng. Đổi số bản khi thay index.html.
const BAN='ctn-0d00da56', TEP=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','Phieu_A4.pdf','Phieu_A5.pdf','Phieu_A5_50cau.pdf','Phieu_A4_120cau.pdf','Phieu_do_co_tu_luan.pdf'];
self.addEventListener('install',e=>e.waitUntil(caches.open(BAN).then(c=>c.addAll(TEP)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==BAN&&x.startsWith('ctn-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))); });
