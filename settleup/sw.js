const PREFIX='settleup-pwa-'+self.registration.scope+'-';
const CACHE=PREFIX+"754010e5e88b";
const ASSETS=['./index.html','./SettleUp.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'}))))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request; if(request.method!=='GET')return;
 const url=new URL(request.url);if(url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 if(request.mode==='navigate'){
  const paths=['./','./index.html','./SettleUp.html'].map(p=>new URL(p,self.registration.scope).pathname);
  if(!paths.includes(url.pathname))return;
  event.respondWith(fetch(request).catch(()=>caches.open(CACHE).then(cache=>cache.match(new URL('./index.html',self.registration.scope)))));return;
 }
 if(ASSETS.some(p=>new URL(p,self.registration.scope).href===url.href))event.respondWith(caches.open(CACHE).then(cache=>cache.match(request).then(hit=>hit||fetch(request))));
});
