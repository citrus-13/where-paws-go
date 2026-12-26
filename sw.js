// Cache only this static application shell. Local saves and downloads
// never enter Cache Storage. Updates switch after the previous tabs close.
const key='where-paws-go:'+new URL(self.registration.scope).pathname+':';
const version=key+'f03ce400b31f55822a';
const urls=["index.html","game.js?v=58960dcd4186","game.css?v=df71beaaa44c","icon-192.png","icon-512.png","support.html","paper.css","privacy.html","app.webmanifest","mobile.png","paris-data.json"].map(name=>new URL(name,self.registration.scope).href);
const root=self.registration.scope;
const index=new URL('index.html',root).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(version);
  await cache.addAll(urls.map(url=>new Request(url,{cache:'reload',credentials:'omit',redirect:'error'})));
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(key)&&name!==version)await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const r=event.request;
  if(r.method!=='GET'||r.headers.has('range'))return;
  const url=r.url===root?index:r.url;
  if(!urls.includes(url))return;
  event.respondWith((async()=>{
    const cache=await caches.open(version);
    return await cache.match(url)||fetch(r);
  })());
});
