const CACHE = "aurelia-shell-v23";
const APP_SHELL = [
  "/",
  "/index.html",
  "/manifest.webmanifest",
  "/assets/css/styles.css",
  "/assets/css/visual-redesign.css",
  "/assets/css/dynamic-stage.css",
  "/assets/js/app.js",
  "/assets/images/aurelia-background.jpeg",
  "/assets/images/aurelia-background-mobile.jpeg",
  "/assets/images/aurelia-station.svg",
  "/assets/images/eclipse-night.jpeg",
  "/assets/images/noche-ciudad.svg",
  "/assets/images/scenes/scene-casos-hub.svg",
  "/assets/images/scenes/scene-aurelia-interrogatorio.svg",
  "/assets/images/scenes/scene-aurelia-pruebas.svg",
  "/assets/images/scenes/scene-aurelia-acusacion.svg",
  "/assets/images/scenes/scene-noche-historia.svg",
  "/assets/images/scenes/scene-noche-interrogatorio.svg",
  "/assets/images/scenes/scene-noche-pruebas.svg",
  "/assets/images/scenes/scene-noche-acusacion.svg",
  "/assets/images/chars/fiscal.svg",
  "/assets/images/chars/valeria.svg",
  "/assets/images/chars/julian.svg",
  "/assets/images/chars/nadia.svg",
  "/assets/images/chars/tomas.svg",
  "/assets/images/chars/elias.svg",
  "/assets/images/chars/bruno.svg",
  "/assets/images/chars/diego.svg",
  "/assets/images/chars/samuel.svg",
  "/assets/images/chars/lucia.svg",
  "/assets/images/chars/renata.svg",
  "/assets/icons/aurelia.svg",
  "/assets/icons/aurelia-180.png",
  "/assets/icons/aurelia-192.png",
  "/assets/icons/aurelia-512.png"
];

self.addEventListener("install",event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(APP_SHELL)).then(()=>self.skipWaiting()));
});

self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(
    keys.filter(key=>key.startsWith("aurelia-shell-")&&key!==CACHE).map(key=>caches.delete(key))
  )).then(()=>self.clients.claim()));
});

self.addEventListener("fetch",event=>{
  const request=event.request;
  const url=new URL(request.url);
  if(request.method!=="GET"||url.origin!==self.location.origin||url.pathname.startsWith("/api/"))return;

  if(request.mode==="navigate"){
    event.respondWith((async()=>{
      try{
        const response=await fetch(request);
        if(response.ok){
          const cache=await caches.open(CACHE);
          await cache.put(request,response.clone());
        }
        return response;
      }catch{
        return await caches.match(request)||await caches.match("/index.html");
      }
    })());
    return;
  }

  event.respondWith((async()=>{
    try{
      const response=await fetch(request);
      if(response.ok){
        const cache=await caches.open(CACHE);
        await cache.put(request,response.clone());
      }
      return response;
    }catch{
      return await caches.match(request)||Response.error();
    }
  })());
});
