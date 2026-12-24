const CACHE='gfit-shell-v11';
const ASSETS=['./','./index.html','./client.html','./account-deactivated.html','./onboarding.html','./assets/style.css','./assets/client.css','./assets/client.js','./assets/icons.js','./trainer.html','./assets/trainer.css','./assets/trainer.js','./assets/onboarding.css','./assets/onboarding.js','./assets/pwa.js','./manifest.webmanifest','./assets/gfit-icon.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
// Network-first for every same-origin page and asset so clients always receive the latest deployed UI.
// Keep a cached fallback for offline use; never intercept Supabase or other external requests.
self.addEventListener('fetch',event=>{
 const request=event.request;
 const url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin)return;
 event.respondWith(fetch(request,{cache:'no-store'}).then(response=>{
  if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy));}
  return response;
 }).catch(()=>caches.match(request).then(cached=>cached|| (request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
