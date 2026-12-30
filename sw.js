// Netz zuerst, damit Updates sofort ankommen; ohne Netz aus dem Cache
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open('farbe').then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
