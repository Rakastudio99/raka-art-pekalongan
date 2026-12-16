/* Kasir Raka Art: bisa dibuka tanpa internet. Halaman diambil dari internet dulu (supaya versi baru langsung masuk), kalau offline pakai salinan. */
var C="kasir-raka-v1.2";
var FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(FILES);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("kasir-raka-")===0&&x!==C;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(function(res){if(res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put("index.html",cp);});}return res;}).catch(function(){return caches.match("index.html");}));return;}
 e.respondWith(caches.match(r).then(function(m){return m||fetch(r);}));});
