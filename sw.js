const CACHE_NAME = 'isuzu-terrain-v6.2.1';
const APP_VERSION = '6.2.1';
const SHELL = ['./','./index.html','./leaflet-loader.js'];
self.addEventListener('install', e => e.waitUntil((async()=>{
  const responses = await Promise.all(SHELL.map(async path=>{const r=await fetch(path,{cache:'reload'});if(!r.ok)throw Error('Préchargement '+path);return r;}));
  const cache=await caches.open(CACHE_NAME);
  await Promise.all(SHELL.map((path,i)=>cache.put(path,responses[i])));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('isuzu-terrain-')&&k!==CACHE_NAME)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url),scope=new URL(self.registration.scope);
 if(r.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 const relative=u.pathname.slice(scope.pathname.length);
 if(!['','index.html','leaflet-loader.js'].includes(relative))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE_NAME);const path=relative==='leaflet-loader.js'?'./leaflet-loader.js':'./index.html';const hit=await c.match(path);return hit||fetch(r);})());
});
self.addEventListener('message',e=>{if(e.data?.type==='GET_VERSION')e.ports[0]?.postMessage({type:'VERSION',cache:CACHE_NAME,app:APP_VERSION});if(e.data?.type==='SKIP_WAITING')e.waitUntil(self.skipWaiting());if(e.data?.type==='CLEAR_CACHE')e.waitUntil(caches.delete(CACHE_NAME));});
