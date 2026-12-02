const CACHE = "kbr-express-v103";   // поднимать при каждой правке app.js / style.css / index.html

const ASSETS = [
  "./", "./index.html", "./style.css", "./app.js", "./manifest.json",
  "./kbr.geojson",
  "./img/hero.jpg",
  "./img/nalchik.jpg",
  "./img/elbrus.jpg",
  "./img/chegem.jpg",
  "./img/narzan.jpg",
  "./img/lakes.jpg",
  "./img/ethno.jpg",
  "./img/chateau.jpg",
  "./img/abai-su.jpg",
  "./img/sultan.jpg",
  "./img/rynok.jpg",
  "./audio/intro.mp3",
  "./audio/nalchik.mp3",
  "./audio/elbrus.mp3",
  "./audio/chegem.mp3",
  "./audio/narzan.mp3",
  "./audio/lakes.mp3",
  "./audio/ethno.mp3",
  "./audio/chateau.mp3"
  "./audio/abai-su.mp3"
  "./audio/sultan.mp3"
  "./audio/rynok.mp3"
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
        return caches.open(CACHE).then(function(cache){ cache.put(e.request, resp.clone()); return resp; });
      }).catch(function(){ return cached; });
    })
  );
});
