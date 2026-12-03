const CACHE = "kbr-express-v111";

const ASSETS = [
  "./", "./index.html", "./style.css", "./app.js", "./manifest.json",
  "./kbr.geojson",
  "./img/hero.jpg"
];

self.addEventListener("install", function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(c){ return c.addAll(ASSETS); })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(
        keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); })
      );
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function(e){
  e.respondWith(
    caches.match(e.request).then(function(cached){
      return cached || fetch(e.request).then(function(resp){
        // Кэшируем ТОЛЬКО успешные ответы, 404 не кэшируем
        if (resp.status === 200) {
          var copy = resp.clone();
          caches.open(CACHE).then(function(cache){ cache.put(e.request, copy); });
        }
        return resp;
      }).catch(function(){ return cached; });
    })
  );
});
